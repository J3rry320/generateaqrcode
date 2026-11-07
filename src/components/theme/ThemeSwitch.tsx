"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";

export const ThemeSwitch: React.FC = () => {
  const { theme, toggleTheme, mounted } = useTheme();

  // Prior to hydration mount, render with light state to avoid hydration mismatch
  const isDark = mounted ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex items-center justify-center w-8 h-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-[#181818] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#222222] hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141414] dark:focus-visible:ring-[#f7f7f6] cursor-pointer"
    >
      {isDark ? (
        // Moon Icon (Active when dark theme is on)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 text-[#f7f7f6] transition-transform hover:rotate-12"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      ) : (
        // Sun Icon (Active when light theme is on)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 text-[#141414] transition-transform hover:rotate-45"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      )}
    </button>
  );
};
