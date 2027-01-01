# Draft pinned issue: Migrating to v0.4.0 (plugin → integration)

Do not post until v0.4.0 is published.

**Coming from v0.3.5:** back up HA → update in Marketplace → restart → add Snapmaker U1 Card integration (Zeroconf/manual) → dashboard YAML unchanged → check screen/map/History/Timelapses → remove old dashboard resource if listed. Moonraker/Lava can stay.
**New:** install Integration, restart, wizard, add card.
**Beta:** update or zip over existing folder; entry/entities/options kept, `(sergey08)` visible suffix gone, IDs unchanged.
**Known limits:** catalog category must flip before the stable update is offered; if Marketplace still shows Dashboard/Panel, do not install from that listing. Rollback to v0.3.5 keeps dashboard YAML; automations on new entities are orphaned.
Report here: HA version, previous version, install route, exact error.
