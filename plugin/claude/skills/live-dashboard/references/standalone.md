# Standalone browser backend (`HC_TERMINAL_ID` is unset)

A local web server shows your dashboard in a browser tab.

- **Page directory:** pick one slug for this session (e.g. `api-refactor`) and keep it; it is your `<pageId>`:
  `PAGE_DIR="${OPENUI_DASHBOARD_DIR:-$HOME/.openui-dashboard/pages}/<slug>"`
- **Server:** unless something already listens on `127.0.0.1:4173`, start `npx -y github:haowjy/openui-dashboard` in the background, then give the user `http://127.0.0.1:4173`.
- **Prompt:** run `npx -y github:haowjy/openui-dashboard --prompt-path`; it prints the absolute path of `PROMPT.md`.
- **Other pages:** `npx -y github:haowjy/openui-dashboard --pages` lists every page: its `dashboard://` id, title, waiting answers, sub-dashboards and links (`--json` to parse).
- **Answers:** clicking **Copy** in the composer puts the answers on the user's clipboard; they paste them into your terminal.
