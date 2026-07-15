import { HiSun, HiMoon } from "react-icons/hi2";
import { useTheme } from "../hooks/useTheme";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-all duration-300 ease-out-expo hover:border-blue hover:text-blue ${className}`}
    >
      {isDark ? <HiSun className="text-lg" /> : <HiMoon className="text-lg" />}
    </button>
  );
};

export default ThemeToggle;
