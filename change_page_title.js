// ==UserScript==
// @name         Change Page Title Hotkey
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Press Ctrl+Shift+Y to set a custom document title
// @author       You
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const HOTKEY = {
        ctrl: true,
        shift: true,
        key: 'y'          // Ctrl+Shift+Y (change as desired)
    };

    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey === HOTKEY.ctrl &&
            e.shiftKey === HOTKEY.shift &&
            e.key.toLowerCase() === HOTKEY.key &&
            !e.altKey && !e.metaKey) {

            e.preventDefault();
            e.stopPropagation();

            const current = document.title;
            const newTitle = prompt('Enter new page title:', current);

            if (newTitle !== null && newTitle.trim() !== '') {
                document.title = newTitle.trim();
            }
        }
    }, true); // capture phase so it fires early
})();