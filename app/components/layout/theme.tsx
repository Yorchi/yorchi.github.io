import { useSyncExternalStore } from "react";

import { useHydrated } from "./use-hydrated";

const themes = ["system", "light", "dark"] as const;
type Theme = (typeof themes)[number];

const storageKey = "yorchi-theme";
const preferenceChange = "yorchi:theme-change";

function isTheme(value: unknown): value is Theme {
  return themes.some((theme) => theme === value);
}

// Runs while the browser parses the head, before the stylesheet or app loads.
export const themeBootstrap = `(() => {
  const root = document.documentElement;
  root.dataset.shellJs = "";
  let preference;
  try {
    preference = localStorage.getItem(${JSON.stringify(storageKey)});
  } catch {}
  root.dataset.theme = ${JSON.stringify(themes)}.includes(preference) ? preference : "system";
})();`;

function readAppliedTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return isTheme(theme) ? theme : "system";
}

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) {
      document.documentElement.dataset.theme = isTheme(event.newValue)
        ? event.newValue
        : "system";
      onChange();
    }
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(preferenceChange, onChange);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(preferenceChange, onChange);
  };
}

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // The current page can still change theme when storage is unavailable.
  }
  window.dispatchEvent(new Event(preferenceChange));
}

export function ThemeSelect() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    readAppliedTheme,
    () => "system",
  );
  const hydrated = useHydrated();

  return (
    <label className="shell-theme flex shrink-0 items-center gap-2 text-small">
      <span className="sr-only desktop:not-sr-only">Theme</span>
      <select
        className="control-transition min-h-target rounded-control border-(length:--border-rule) border-line-control bg-surface px-2 font-medium hover:bg-surface-hover"
        disabled={!hydrated}
        value={theme}
        onChange={(event) => {
          const value = event.currentTarget.value;
          if (isTheme(value)) setTheme(value);
        }}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
