# AGENTS.md

## Project Overview

Tiny userscript that lets users set persistent custom browser tab titles via a hotkey (`Ctrl+Shift+Y`). Titles are stored in `localStorage` under the key `customPageTitles` as a map of exact `location.href` → title string.

## Key Files

- `persistent-page-title.user.js` — the entire userscript (single file, no build step)
- `README.md` — user-facing documentation

## Design Principles

- Keep it extremely simple
- No external dependencies
- Prefer exact URL matching
- Reset = blank prompt + reload (no need to store original titles)
- localStorage is intentionally used (per-origin is a feature here)

## Common Tasks

- Change hotkey → edit the `HOTKEY` object
- Adjust retry timing for SPAs → edit the `setTimeout` calls
- Never add frameworks, bundlers, or GM_* storage unless explicitly requested