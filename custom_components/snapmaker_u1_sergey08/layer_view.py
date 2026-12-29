"""Whole-file G-code layer parser for the layer view.

Mechanism inspired by Ironoxx/ha-snapmaker-u1-card (MIT): parse once in
the companion integration, keep byte offsets per extrusion polyline and
serve one layer at a time. This is an independent implementation; no
Ironoxx code is copied.
"""

from __future__ import annotations

import ast
import math
import re
from typing import Any

_MAX_POINTS_PER_LAYER = 60000
_MIN_POINT_DISTANCE = 0.2
_PARAM_RE = re.compile(r"([XYZEF])(-?(?:\d+(?:\.\d*)?|\.\d+))")
_SET_LAYER_RE = re.compile(r"SET_PRINT_STATS_INFO\b[^;\n]*\bCURRENT_LAYER=(\d+)", re.I)
_CURA_LAYER_RE = re.compile(r";\s*LAYER:(\d+)\b", re.I)
_OBJECT_DEFINE_RE = re.compile(
    r"EXCLUDE_OBJECT_DEFINE\b[^;\n]*\bNAME=(\"[^\"]+\"|\S+)[^;\n]*\bPOLYGON=(\[[^\]]*\])",
    re.I,
)
_OBJECT_START_RE = re.compile(r"EXCLUDE_OBJECT_START\b[^;\n]*\bNAME=(\"[^\"]+\"|\S+)", re.I)
_TYPE_RE = re.compile(r";\s*(?:TYPE|FEATURE)\s*:\s*(.+)$", re.I)
_TOOL_RE = re.compile(r"^T(\d+)\b")


def _clean_name(value: str) -> str:
    return value.strip().strip('"').strip("'")


def _marker_kind(line: str) -> tuple[str, int | None] | None:
    match = _SET_LAYER_RE.search(line)
    if match:
        return ("set", int(match.group(1)))
    upper = line.upper()
    if ";LAYER_CHANGE" in upper or "; LAYER_CHANGE" in upper:
        return ("change", None)
    if ";CHANGE_LAYER" in upper or "; CHANGE_LAYER" in upper:
        return ("change", None)
    match = _CURA_LAYER_RE.search(line)
    if match:
        return ("cura", int(match.group(1)) + 1)
    return None


def _choose_marker(lines: list[tuple[int, str]]) -> str | None:
    kinds: dict[str, int] = {}
    for _offset, line in lines:
        marker = _marker_kind(line)
        if marker:
            kind, layer = marker
            if kind == "set" and (layer or 0) < 1:
                continue
            kinds[kind] = kinds.get(kind, 0) + 1
    for kind in ("set", "change", "cura"):
        if kinds.get(kind):
            return kind
    return None


def _arc_points(
    x: float, y: float, tx: float, ty: float, i: float, j: float, clockwise: bool
) -> list[tuple[float, float]]:
    cx, cy = x + i, y + j
    radius = math.hypot(x - cx, y - cy)
    if radius <= 0:
        return [(tx, ty)]
    start = math.atan2(y - cy, x - cx)
    end = math.atan2(ty - cy, tx - cx)
    if clockwise:
        while end >= start:
            end -= 2 * math.pi
    else:
        while end <= start:
            end += 2 * math.pi
    steps = max(2, min(64, int(abs(end - start) * radius / 0.5) + 1))
    return [
        (
            cx + radius * math.cos(start + (end - start) * step / steps),
            cy + radius * math.sin(start + (end - start) * step / steps),
        )
        for step in range(1, steps + 1)
    ]


def parse_gcode_layers(data: bytes) -> dict[str, Any]:
    """Parse extrusion polylines grouped by layer.

    Segment format: [logical_tool, kind, byte_offset, object, points]
    kind: 0 normal, 1 support, 2 prime tower. Points are a flat
    [x1, y1, x2, y2, ...] list rounded to 2 decimals.
    """
    raw_lines: list[tuple[int, str]] = []
    offset = 0
    for raw in data.splitlines(keepends=True):
        raw_lines.append((offset, raw.decode("utf-8", "ignore").rstrip("\r\n")))
        offset += len(raw)
    marker_kind = _choose_marker(raw_lines)

    layers: dict[int, dict[str, Any]] = {}
    object_bounds: dict[str, list[float]] = {}
    sample: list[tuple[float, float]] = []
    sample_stride = 1
    seen_points = 0

    current_layer = 0
    sequential_layer = 0
    layer_start = 0
    layer_z: float | None = None
    pending_z: float | None = None
    x = y = z = e = None
    absolute = True
    e_absolute = True
    tool = 0
    kind = 0
    current_object: str | None = None
    segment: list[Any] | None = None
    segment_key: tuple[Any, ...] | None = None
    layer_points = 0

    def ensure_layer(number: int, start: int) -> dict[str, Any]:
        return layers.setdefault(
            number,
            {
                "layer": number,
                "z": None,
                "start_offset": start,
                "end_offset": len(data),
                "segments": [],
                "tools": set(),
                "truncated": False,
            },
        )

    def flush() -> None:
        nonlocal segment, segment_key
        if segment is not None and len(segment[4]) >= 4 and current_layer >= 1:
            entry = ensure_layer(current_layer, layer_start)
            if layer_points <= _MAX_POINTS_PER_LAYER:
                entry["segments"].append(segment)
                entry["tools"].add(segment[0])
            else:
                entry["truncated"] = True
        segment = None
        segment_key = None

    def add_point(px: float, py: float) -> None:
        nonlocal seen_points, sample_stride
        seen_points += 1
        if seen_points % sample_stride == 0:
            sample.append((px, py))
            if len(sample) > 30000:
                sample[:] = sample[::2]
                sample_stride *= 2

    for line_offset, raw_line in raw_lines:
        define = _OBJECT_DEFINE_RE.search(raw_line)
        if define:
            try:
                polygon = ast.literal_eval(define.group(2))
                points = [
                    (float(p[0]), float(p[1]))
                    for p in polygon
                    if isinstance(p, (list, tuple)) and len(p) >= 2
                ]
            except Exception:
                points = []
            if points:
                object_bounds[_clean_name(define.group(1))] = [
                    min(p[0] for p in points),
                    min(p[1] for p in points),
                    max(p[0] for p in points),
                    max(p[1] for p in points),
                ]

        marker = _marker_kind(raw_line)
        if marker and marker[0] == marker_kind:
            flush()
            if marker_kind == "change":
                sequential_layer += 1
                new_layer = sequential_layer
            else:
                new_layer = int(marker[1] or 0)
            if current_layer >= 1 and current_layer in layers:
                layers[current_layer]["end_offset"] = line_offset
            current_layer = new_layer
            layer_start = line_offset
            layer_z = None
            layer_points = 0
            if current_layer >= 1:
                ensure_layer(current_layer, layer_start)
            continue

        z_comment = re.search(r";\s*Z:\s*(-?(?:\d+(?:\.\d*)?|\.\d+))", raw_line, re.I)
        if z_comment:
            pending_z = float(z_comment.group(1))
        type_match = _TYPE_RE.search(raw_line)
        if type_match:
            feature = type_match.group(1).strip().lower()
            new_kind = 1 if "support" in feature else 2 if "prime tower" in feature else 0
            if new_kind != kind:
                flush()
                kind = new_kind
            continue

        start_match = _OBJECT_START_RE.search(raw_line)
        if start_match:
            flush()
            current_object = _clean_name(start_match.group(1))
            continue
        if "EXCLUDE_OBJECT_END" in raw_line.upper():
            flush()
            current_object = None
            continue

        line = raw_line.split(";", 1)[0].strip().upper()
        if not line:
            continue
        tool_match = _TOOL_RE.match(line)
        if tool_match:
            flush()
            tool = int(tool_match.group(1))
            continue
        code_match = re.match(r"([GM]\d+)\b", line)
        if not code_match:
            continue
        code = code_match.group(1)
        if code == "G90":
            absolute = True
            e_absolute = True
            continue
        if code == "G91":
            absolute = False
            e_absolute = False
            continue
        if code == "M82":
            e_absolute = True
            continue
        if code == "M83":
            e_absolute = False
            continue
        params = {letter: float(value) for letter, value in _PARAM_RE.findall(line)}
        if code == "G92":
            if "E" in params:
                e = params["E"]
            continue
        if code not in ("G0", "G1", "G2", "G3"):
            continue

        tx = x if "X" not in params else params["X"] if absolute else (x or 0) + params["X"]
        ty = y if "Y" not in params else params["Y"] if absolute else (y or 0) + params["Y"]
        tz = z if "Z" not in params else params["Z"] if absolute else (z or 0) + params["Z"]
        de = 0.0
        if "E" in params:
            if e_absolute:
                de = 0.0 if e is None else params["E"] - e
                if de < 0 and params["E"] < 2:
                    de = params["E"]
                e = params["E"]
            else:
                de = params["E"]
                e = (e or 0) + params["E"]

        extruding = (
            current_layer >= 1
            and de > 0
            and x is not None
            and y is not None
            and tx is not None
            and ty is not None
            and (tx != x or ty != y)
        )
        if extruding:
            if layer_z is None:
                layer_z = pending_z if pending_z is not None else tz if tz is not None else z
                ensure_layer(current_layer, layer_start)["z"] = layer_z
                pending_z = None
            key = (current_layer, tool, kind, current_object)
            if segment is None or segment_key != key:
                flush()
                segment = [tool, kind, line_offset, current_object, [round(x, 2), round(y, 2)]]
                segment_key = key
                layer_points += 1
                add_point(x, y)
            if code in ("G2", "G3") and ("I" in params or "J" in params):
                points = _arc_points(
                    x, y, tx, ty, params.get("I", 0), params.get("J", 0), code == "G2"
                )
            else:
                points = [(tx, ty)]
            for px, py in points:
                flat = segment[4]
                last_x, last_y = flat[-2], flat[-1]
                is_last = (px, py) == points[-1]
                if is_last or math.hypot(px - last_x, py - last_y) >= _MIN_POINT_DISTANCE:
                    flat.extend((round(px, 2), round(py, 2)))
                    layer_points += 1
                    add_point(px, py)
        else:
            flush()
        if tx is not None:
            x = tx
        if ty is not None:
            y = ty
        if tz is not None:
            z = tz
    flush()

    ordered = [layers[number] for number in sorted(layers) if number >= 1]
    for entry in ordered:
        entry["tools"] = sorted(entry["tools"])

    view_bounds = None
    if sample:
        xs = sorted(p[0] for p in sample)
        ys = sorted(p[1] for p in sample)

        def percentile(values: list[float], fraction: float) -> float:
            index = min(len(values) - 1, max(0, int(fraction * len(values))))
            return values[index]

        x1, x2 = percentile(xs, 0.005), percentile(xs, 0.995)
        y1, y2 = percentile(ys, 0.005), percentile(ys, 0.995)
        inside = [p for p in sample if x1 <= p[0] <= x2 and y1 <= p[1] <= y2]
        if inside:
            x1 = min(p[0] for p in inside)
            y1 = min(p[1] for p in inside)
            x2 = max(p[0] for p in inside)
            y2 = max(p[1] for p in inside)
        for bounds in object_bounds.values():
            x1, y1 = min(x1, bounds[0]), min(y1, bounds[1])
            x2, y2 = max(x2, bounds[2]), max(y2, bounds[3])
        pad = max(5.0, 0.08 * max(x2 - x1, y2 - y1))
        view_bounds = [round(x1 - pad, 2), round(y1 - pad, 2), round(x2 + pad, 2), round(y2 + pad, 2)]

    return {
        "layers": ordered,
        "total_layers": ordered[-1]["layer"] if ordered else 0,
        "first_layer": ordered[0]["layer"] if ordered else 0,
        "view_bounds": view_bounds,
        "object_bounds": object_bounds,
    }


def layer_payload(parsed: dict[str, Any], layer: int | None) -> dict[str, Any]:
    """Return one parsed layer plus file-level framing metadata."""
    layers = parsed.get("layers") or []
    if not layers:
        return {
            "layer": 0,
            "total_layers": 0,
            "first_layer": 0,
            "z": None,
            "start_offset": 0,
            "end_offset": 0,
            "segments": [],
            "tools": [],
            "view_bounds": parsed.get("view_bounds"),
            "truncated": False,
        }
    wanted = layers[0]["layer"] if layer is None else layer
    entry = min(layers, key=lambda item: abs(item["layer"] - wanted))
    return {
        "layer": entry["layer"],
        "total_layers": parsed["total_layers"],
        "first_layer": parsed["first_layer"],
        "z": entry["z"],
        "start_offset": entry["start_offset"],
        "end_offset": entry["end_offset"],
        "segments": entry["segments"],
        "tools": entry["tools"],
        "view_bounds": parsed.get("view_bounds"),
        "truncated": entry["truncated"],
    }
