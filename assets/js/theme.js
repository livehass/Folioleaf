(function () {
    const root = document.documentElement;
    let saved;
    try {
        saved = localStorage.getItem("folioleaf-theme");
    } catch (e) {}
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
    document.addEventListener("DOMContentLoaded", () => {
        const b = document.querySelector("[data-toggle-theme]");
        if (!b) return;
        b.hidden = false;
        const dark = () =>
            root.dataset.theme
                ? root.dataset.theme === "dark"
                : matchMedia("(prefers-color-scheme: dark)").matches;
        const update = () => b.setAttribute("aria-pressed", String(dark()));
        update();
        b.addEventListener("click", () => {
            root.dataset.theme = dark() ? "light" : "dark";
            try {
                localStorage.setItem("folioleaf-theme", root.dataset.theme);
            } catch (e) {}
            update();
        });
        matchMedia("(prefers-color-scheme: dark)").addEventListener(
            "change",
            update,
        );
    });
})();
