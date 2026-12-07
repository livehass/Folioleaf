(function () {
    const root = document.documentElement;
    const storageKey = "folioleaf-theme";
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    // Apply the saved preference before the page is rendered.
    function applyPreference(preference) {
        if (preference === "light" || preference === "dark") {
            root.dataset.theme = preference;
        } else {
            delete root.dataset.theme;
        }
    }

    try {
        applyPreference(window.localStorage.getItem(storageKey));
    } catch {
        // System colors remain available when storage is blocked.
    }

    function isDark() {
        return root.dataset.theme
            ? root.dataset.theme === "dark"
            : systemTheme.matches;
    }

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.querySelector("[data-toggle-theme]");

        if (!button) {
            return;
        }

        function updateButton() {
            button.setAttribute("aria-pressed", String(isDark()));
        }

        updateButton();
        button.hidden = false;

        button.addEventListener("click", () => {
            const preference = isDark() ? "light" : "dark";
            applyPreference(preference);

            try {
                window.localStorage.setItem(storageKey, preference);
            } catch {
                // The toggle still works for the current page.
            }

            updateButton();
        });

        systemTheme.addEventListener("change", updateButton);

        // Keep the preference synchronized across same-origin tabs.
        window.addEventListener("storage", (event) => {
            if (event.key !== storageKey && event.key !== null) {
                return;
            }

            try {
                if (event.storageArea !== window.localStorage) {
                    return;
                }
            } catch {
                return;
            }

            applyPreference(event.newValue);
            updateButton();
        });
    });
})();
