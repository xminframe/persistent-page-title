# Persistent Page Title Hotkey

A tiny Tampermonkey / Violentmonkey userscript that lets you set a custom browser tab title with a keyboard shortcut. The title is saved per exact URL and automatically restored on future visits.

## Features

- **Hotkey**: `Ctrl+Shift+Y` opens a prompt to set a custom title
- **Persistent**: Titles are stored in `localStorage` (per origin) and survive page reloads and browser restarts
- **Auto-apply**: Saved titles are applied as early as possible on page load
- **Reset**: Leave the prompt blank → deletes the saved title for that URL and reloads the page so the original title returns
- Works on virtually every website
- Zero dependencies, no external requests

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or [Violentmonkey](https://violentmonkey.github.io/))
2. Click the link below (or open the raw file URL):

   **[Install persistent-page-title.user.js](https://raw.githubusercontent.com/xminframe/persistent-page-title/main/persistent-page-title.user.js)**

3. Confirm the installation in your userscript manager

## Usage

- Press **Ctrl+Shift+Y** on any page
- Type a new title and press OK → the tab title updates immediately and is saved
- To restore the original title: press the hotkey again and leave the prompt **empty**, then press OK. The page will reload with its original title

### Notes

- Titles are matched against the exact `location.href` (including query parameters and hash)
- Storage is per website origin (normal `localStorage` behavior)
- The change is temporary until the next visit if you don’t save it; once saved it is automatic
- `localStorage` limits are typically 5–10 MB per origin. Even thousands of titles stay well under that

## Why?

When you keep dozens of tabs open (docs, tickets, dashboards, research, etc.), the default page titles are often useless or identical. A short custom title makes tab switching dramatically faster.

## Contributing

Issues and pull requests are welcome. Keep changes small and focused — the goal is to stay simple.

## License

MIT

## Credits

Script written with assistance from [Grok](https://x.ai/grok)
