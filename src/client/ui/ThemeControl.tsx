import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { isThemePreference, nextThemePreference, resolveTheme, THEME_STORAGE_KEY, type ThemePreference } from "./theme";

interface ThemeValue {
  preference: ThemePreference;
  theme: "day" | "night";
  cyclePreference: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

function systemPrefersDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(readPreference);
  const [systemDark, setSystemDark] = useState(systemPrefersDark);
  const theme = resolveTheme(preference, systemDark);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystem = () => setSystemDark(media.matches);
    const updatePreference = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) setPreference(readPreference());
    };

    media.addEventListener("change", updateSystem);
    window.addEventListener("storage", updatePreference);
    return () => {
      media.removeEventListener("change", updateSystem);
      window.removeEventListener("storage", updatePreference);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === "night" ? "dark" : "light";
    const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaThemeColor) metaThemeColor.content = theme === "night" ? "#141d1a" : "#f4f3ee";
  }, [theme]);

  const cyclePreference = () => {
    const next = nextThemePreference(preference);
    setPreference(next);
    try {
      if (next === "system") window.localStorage.removeItem(THEME_STORAGE_KEY);
      else window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // The selection still applies for this visit when storage is unavailable.
    }
  };

  return <ThemeContext.Provider value={{ preference, theme, cyclePreference }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("ThemeProvider is missing");
  return value;
}

export function ThemeControl({ className = "" }: { className?: string }) {
  const { preference, theme, cyclePreference } = useTheme();
  const next = nextThemePreference(preference);
  const label = preference === "system" ? `System (currently ${theme === "day" ? "Day" : "Night"})` : preference === "day" ? "Day" : "Night";
  const icon = theme === "day"
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" /></svg>;

  return <button
    type="button"
    className={`theme-control ${className}`.trim()}
    onClick={cyclePreference}
    aria-label={`Theme preference: ${label}. Activate to switch to ${next === "system" ? "System" : next === "day" ? "Day" : "Night"} mode.`}
    title={`Theme: ${label} · Click for ${next === "system" ? "System" : next === "day" ? "Day" : "Night"}`}
    data-preference={preference}
  >
    {icon}<span className="theme-control-label">{preference === "system" ? "System" : preference === "day" ? "Day" : "Night"}</span>
  </button>;
}
