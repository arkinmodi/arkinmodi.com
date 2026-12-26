(() => {
  const root = document.documentElement;
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");

  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      root.dataset.theme = savedTheme;
    }
  } catch {
    // The system theme still works when storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.querySelector(".theme-toggle");

    if (themeToggle) {
      const activeTheme = () =>
        root.dataset.theme ?? (systemTheme.matches ? "dark" : "light");
      const updateSwitch = () => {
        themeToggle.setAttribute(
          "aria-checked",
          String(activeTheme() === "dark"),
        );
      };

      themeToggle.addEventListener("click", () => {
        const theme = activeTheme() === "dark" ? "light" : "dark";
        root.dataset.theme = theme;
        updateSwitch();
        try {
          localStorage.setItem("theme", theme);
        } catch {
          // Keep the choice for this page when storage is unavailable.
        }
      });
      systemTheme.addEventListener("change", updateSwitch);
      updateSwitch();
      themeToggle.hidden = false;
    }

    const motionToggle = document.querySelector(".motion-toggle");
    if (motionToggle) {
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
      const setPlayback = (playing) => {
        root.toggleAttribute("data-play-gradient", playing);
        motionToggle.textContent = playing ? "Pause gradient" : "Play gradient";
      };

      motionToggle.addEventListener("click", () => {
        setPlayback(!root.hasAttribute("data-play-gradient"));
      });
      reducedMotion.addEventListener("change", () => setPlayback(false));
      motionToggle.hidden = false;
    }
  });
})();
