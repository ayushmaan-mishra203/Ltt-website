"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ltt-theme");
    if (saved === "dark") {
      setIsDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute(
      "data-theme",
      next ? "dark" : "light"
    );
    localStorage.setItem("ltt-theme", next ? "dark" : "light");
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav className="navbar" id="navbar">
        <div className="navbar-inner">
          <a href="#home" className="navbar-logo">
            L<span>TT</span>
          </a>

          <ul className="navbar-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#explore">Explore</a>
            </li>
            <li>
              <a href="#videos">Videos</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              id="theme-toggle"
            >
              <div className="theme-toggle-knob">
                {isDark ? "🌙" : "☀️"}
              </div>
            </button>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              id="mobile-menu-btn"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <a href="#home" onClick={closeMobile}>
          Home
        </a>
        <a href="#explore" onClick={closeMobile}>
          Explore
        </a>
        <a href="#videos" onClick={closeMobile}>
          Videos
        </a>
        <a href="#about" onClick={closeMobile}>
          About
        </a>
      </div>
    </>
  );
}
