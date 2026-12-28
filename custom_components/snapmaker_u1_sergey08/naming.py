"""Visible names that cannot be confused with other Snapmaker integrations."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

# The integration domain is already unique (snapmaker_u1_sergey08), but the
# beta.1/beta.2 default entry and device name was the generic printer name.
# That looked almost identical to Moonraker's "SnapMaker U1" device and close
# to Ironoxx's "Snapmaker U1 (host)" entry in Home Assistant lists.
LEGACY_DEFAULT_NAMES = {"Snapmaker U1", "Snapmaker U1 (sergey08)"}
# The author suffix is only for beta testing, so testers can tell this
# integration from Ironoxx while both are installed. The stable release
# drops the visible suffix to the historical "Snapmaker U1 Card"; the
# internal domain (snapmaker_u1_sergey08) and entity IDs never change.
DEFAULT_NAME = "Snapmaker U1 Card (sergey08)"


def migrated_default_name(data: Mapping[str, Any], title: str | None) -> str | None:
    """Return the unique name only for an untouched legacy default.

    A name chosen by the user is never overwritten. The wizard stored the
    same value in entry data (``name``) and in the entry title, so migrate
    only when both still hold the old generic default (or are empty).
    Entity IDs and unique IDs are registry data and stay untouched.
    """

    stored_name = str(data.get("name") or "").strip()
    stored_title = str(title or "").strip()
    legacy_values = {"", *LEGACY_DEFAULT_NAMES}
    if stored_name in legacy_values and stored_title in legacy_values:
        return DEFAULT_NAME
    return None
