# Draft PR for hacs/default — do not open without Iván's OK

Title: Move sergey08/snapmaker-u1-card from plugin to integration

Diff:
```diff
--- a/plugin
+++ b/plugin
-  "sergey08/snapmaker-u1-card",
--- a/integration
+++ b/integration
+  "sergey08/snapmaker-u1-card",
```
Insert alphabetically in `integration`; remove the single line from `plugin` (verified present 2027-01-01).

Body:
> This is the same already-accepted project changing shape, not a new submission. Snapmaker U1 Card started as a dashboard card (plugin, latest card-only stable v0.3.5). v0.4.0 adds a companion integration in the same repository (`custom_components/snapmaker_u1_sergey08`, `zip_release` in hacs.json) and the integration serves the card, so one install delivers both. Please move the repository from `plugin` to `integration`. The v0.4.0 stable will only be published after this category change lands, so existing plugin users are not offered an update their install category cannot apply. Dashboard YAML, card types and entity IDs are unchanged; users then add the integration via its config flow (Zeroconf/manual).

Order: merge category change first, wait for catalog scan, then publish v0.4.0 stable. Risk: unknown whether Marketplace offers it as update to panel installs or requires remove+reinstall; release notes cover both and old dashboard resource removal.
