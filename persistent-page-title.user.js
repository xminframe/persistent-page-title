// ==UserScript==
// @name         Persistent Page Title Hotkey
// @namespace    https://github.com/xminframe/persistent-page-title
// @version      1.3.0
// @description  Ctrl+Shift+Y to set a custom page title. Titles are saved per exact URL and auto-applied on future visits (including SPA navigations). Blank input deletes the saved title and reloads.
// @author       xminframe
// @match        *://*/*
// @grant        none
// @run-at       document-start
// @homepage     https://github.com/xminframe/persistent-page-title
// @supportURL   https://github.com/xminframe/persistent-page-title/issues
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    const STORAGE_KEY = 'customPageTitles';
    const HOTKEY = { ctrl: true, shift: true, key: 'y' }; // Ctrl+Shift+Y

    function getTitles() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        } catch {
            return {};
        }
    }

    function saveTitles(map) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    }

    function applySavedTitle() {
        const titles = getTitles();
        const url = location.href;
        if (titles[url]) {
            document.title = titles[url];
        }
    }

    // Apply on initial load
    applySavedTitle();
    setTimeout(applySavedTitle, 500);
    setTimeout(applySavedTitle, 2000);

    // --- SPA navigation support (low overhead) ---
    let lastUrl = location.href;

    function onUrlChange() {
        if (location.href !== lastUrl) {
            lastUrl = location.href;
            // Small delay so the new page can set its own title first
            setTimeout(applySavedTitle, 50);
            setTimeout(applySavedTitle, 300);
        }
    }

    // Patch history methods
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function() {
        originalPushState.apply(this, arguments);
        onUrlChange();
    };

    history.replaceState = function() {
        originalReplaceState.apply(this, arguments);
        onUrlChange();
    };

    // Browser back/forward
    window.addEventListener('popstate', onUrlChange);
    // --- end SPA support ---

    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey === HOTKEY.ctrl &&
            e.shiftKey === HOTKEY.shift &&
            e.key.toLowerCase() === HOTKEY.key &&
            !e.altKey && !e.metaKey) {

            e.preventDefault();
            e.stopPropagation();

            const current = document.title;
            const newTitle = prompt(
                'Enter new page title:\n\n(Leave blank to delete saved title and reload the page to restore the original)',
                current
            );

            if (newTitle !== null) {
                const trimmed = newTitle.trim();
                const titles = getTitles();
                const url = location.href;

                if (trimmed === '') {
                    delete titles[url];
                    saveTitles(titles);
                    location.reload();
                } else {
                    titles[url] = trimmed;
                    saveTitles(titles);
                    document.title = trimmed;
                }
            }
        }
    }, true);
})();