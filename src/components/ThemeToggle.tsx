import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(
    (localStorage.getItem("theme") as "light" | "dark") || "light"
  );

  // اعمال تم در بدنه
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="d-flex justify-content-end align-items-center mb-3">
      <button
        onClick={toggleTheme}
        className="btn btn-outline-secondary"
        style={{ borderRadius: "20px", fontSize: "0.9rem" }}
      >
        {theme === "light" ? "🌙 حالت تاریک" : "☀️ حالت روشن"}
      </button>
    </div>
  );
}
