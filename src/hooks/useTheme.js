import { useEffect, useState } from "react";

/**
 * Light/dark theme with localStorage persistence. Light is the default; the
 * pre-paint script in index.html applies the initial class, and this hook keeps
 * React state in sync and writes changes back.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof document === "undefined") return "light";
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* storage unavailable — theme still applies for the session */
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return { theme, toggle };
}
