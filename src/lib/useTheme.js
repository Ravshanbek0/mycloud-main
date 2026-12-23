import { useCallback, useEffect, useState } from "react";

const EVENT = "mycloud:theme";
const current = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");

/** Yorug'/qorong'i mavzu — barcha komponentlar bir-biri bilan sinxron. */
export default function useTheme() {
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    const sync = () => setTheme(current());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const toggle = useCallback(() => {
    const next = current() === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* private rejim */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { theme, toggle, isDark: theme === "dark" };
}
