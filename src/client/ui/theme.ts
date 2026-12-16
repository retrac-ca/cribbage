export type ThemePreference = "system" | "day" | "night";
export type Theme = Exclude<ThemePreference, "system">;

export const THEME_STORAGE_KEY = "retrac-cribbage-theme";

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "day" || value === "night";
}

export function resolveTheme(preference: ThemePreference, systemPrefersDark: boolean): Theme {
  if (preference === "system") return systemPrefersDark ? "night" : "day";
  return preference;
}

export function nextThemePreference(preference: ThemePreference): ThemePreference {
  return preference === "system" ? "day" : preference === "day" ? "night" : "system";
}
