(() => {
  let preference = "system";
  try {
    const saved = localStorage.getItem("retrac-cribbage-theme");
    if (saved === "day" || saved === "night") preference = saved;
  } catch {}
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = preference === "system" ? (dark ? "night" : "day") : preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === "night" ? "dark" : "light";
})();
