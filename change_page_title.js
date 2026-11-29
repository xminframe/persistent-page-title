// ==UserScript==
// @name         Persistent Page Title Hotkey
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Ctrl+Shift+Y to set a custom title (saved per URL). Auto-applies saved titles. Blank input resets.
// @author       You
// @match        *://*/*
// @grant        none
// @run-at       document-start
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

    // Apply early + delayed retries for late title changes
    applySavedTitle();
    setTimeout(applySavedTitle, 500);
    setTimeout(applySavedTitle, 2000);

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
                    // Delete saved title and reload so the page’s original title returns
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