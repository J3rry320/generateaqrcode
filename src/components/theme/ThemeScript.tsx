import React from "react";

/**
 * Runs synchronously in <head> to prevent Flash of Unstyled Content (FOUC).
 * Defaults strictly to light mode (off-white bg, dark foreground).
 */
export const ThemeScript: React.FC = () => {
  const scriptContent = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}}catch(e){}})();`;

  return (
    <script
      id="theme-initializer"
      dangerouslySetInnerHTML={{ __html: scriptContent }}
    />
  );
};
