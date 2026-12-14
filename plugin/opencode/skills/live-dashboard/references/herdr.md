# Herdr backend (`HC_TERMINAL_ID` is set)

Herdr shows your dashboard beside your terminal.

- **Page directory:** `PAGE_DIR="${HERDR_APP_HOME:-$HOME/.config/herdr-app}/data/pages/$HC_TERMINAL_ID"` (your `<pageId>` is `$HC_TERMINAL_ID`)
- **Mod directory:** `MOD_DIR="${HERDR_APP_HOME:-$HOME/.config/herdr-app}/mods/openui-dashboard"`
- **Prompt:** `$MOD_DIR/openui/PROMPT.md`
- **Expected mod version:** `0.1.18` (matches `SKILL.md` `metadata.version`)
- **Other pages:** `node "$MOD_DIR/pages.mjs"` lists the pages in your space: each one's `dashboard://` id, title, agent, waiting answers, sub-dashboards and links (`--all` for every space, `--json` to parse).
- **Answers:** when the user clicks **Send**, Herdr pastes the answers into your terminal without pressing Enter. Every sent answer is also appended to `$PAGE_DIR/answers.jsonl` (`{statement, place, hash, message, at}`).

## Install & version check

Before your first patch, check `$MOD_DIR/openui/PROMPT.md` and `$MOD_DIR/VERSION`:

- **Mod not installed** (`$MOD_DIR/openui/PROMPT.md` is missing): tell the user the Herdr mod is not installed and offer to install it by reading `~/.config/herdr-app/AGENTS.md` and `https://raw.githubusercontent.com/haowjy/openui-dashboard/main/RECIPE.md` (or fall back to `references/standalone.md` if they prefer the browser server).
- **Mod out of date** (`$MOD_DIR/VERSION` is missing or older than `0.1.18`): tell the user the installed version vs. expected version and offer to update `$MOD_DIR` via `https://raw.githubusercontent.com/haowjy/openui-dashboard/main/RECIPE.md`. If `VERSION` is missing or the major/minor version differs, warn that newer skill features (such as `dashboard://` sub-dashboards or newly added components) may fail until the mod is updated.
