// ==UserScript==
// @name         Persistent Page Title Hotkey
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Ctrl+Shift+Y to set a custom title (saved per URL). Auto-applies saved titles.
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

    // Apply as early as possible, and again after a short delay (for SPAs / late title changes)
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
            const newTitle = prompt('Enter new page title:', current);

            if (newTitle !== null) {
                const trimmed = newTitle.trim();
                const titles = getTitles();
                const url = location.href;

                if (trimmed === '') {
                    // Empty string → remove saved title
                    delete titles[url];
                } else {
                    titles[url] = trimmed;
                    document.title = trimmed;
                }
                saveTitles(titles);
            }
        }
    }, true);
})();