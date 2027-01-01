"""Printer identity shared by manual and Zeroconf config flows.

Manual entries historically used ``host:port`` as unique ID while Zeroconf
entries with a Moonraker UUID used ``zeroconf:<uuid>``.  Existing unique IDs
must not change (entity unique IDs derive from them), so duplicates are
detected by the configured host/port across both forms instead.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from typing import Any


def normalize_host(host: Any) -> str:
    return str(host or "").strip().strip("[]").lower().rstrip(".")


def host_port_key(host: Any, port: Any) -> tuple[str, int] | None:
    normalized = normalize_host(host)
    try:
        number = int(port)
    except (TypeError, ValueError):
        return None
    if not normalized or not 1 <= number <= 65535:
        return None
    return normalized, number


def find_duplicate_entry(
    entries: Iterable[Any], host: Any, port: Any, *, exclude_entry_id: str | None = None
) -> Any | None:
    """Return an existing entry for the same host/port, whatever its unique ID."""
    wanted = host_port_key(host, port)
    if wanted is None:
        return None
    for entry in entries:
        if exclude_entry_id and getattr(entry, "entry_id", None) == exclude_entry_id:
            continue
        data: Mapping[str, Any] = getattr(entry, "data", {}) or {}
        if host_port_key(data.get("host"), data.get("port")) == wanted:
            return entry
    return None
