/**
 * Dark Mode Toggle Script
 */

(function() {
    'use strict';

    // Get dark mode preference from localStorage
    function getDarkModePreference() {
        const stored = localStorage.getItem('wp-dark-mode');
        if (stored !== null) {
            return stored === 'true';
        }
        // Check system preference
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    // Save dark mode preference to localStorage
    function saveDarkModePreference(isDarkMode) {
        localStorage.setItem('wp-dark-mode', isDarkMode ? 'true' : 'false');
    }

    // Apply dark mode
    function applyDarkMode(isDarkMode) {
        const body = document.body;
        const toggle = document.getElementById('wp-dark-mode-toggle');

        if (isDarkMode) {
            body.classList.add('dark-mode');
            if (toggle) {
                toggle.textContent = '☀️';
                toggle.classList.remove('light-mode');
            }
        } else {
            body.classList.remove('dark-mode');
            if (toggle) {
                toggle.textContent = '🌙';
                toggle.classList.add('light-mode');
            }
        }

        saveDarkModePreference(isDarkMode);
    }

    // Create toggle button
    function createToggleButton() {
        const button = document.createElement('button');
        button.id = 'wp-dark-mode-toggle';
        button.className = 'wp-dark-mode-toggle light-mode';
        button.setAttribute('aria-label', 'Toggle Dark Mode');
        button.textContent = '🌙';

        // Insert button into body
        document.body.appendChild(button);

        // Add click event
        button.addEventListener('click', function() {
            const isDarkMode = document.body.classList.contains('dark-mode');
            applyDarkMode(!isDarkMode);
        });
    }

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            createToggleButton();
            applyDarkMode(getDarkModePreference());
        });
    } else {
        createToggleButton();
        applyDarkMode(getDarkModePreference());
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addListener(function(e) {
        if (localStorage.getItem('wp-dark-mode') === null) {
            applyDarkMode(e.matches);
        }
    });
})();
