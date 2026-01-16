"use client";

import { createContext, useState } from "react";
import { useEffect } from "react";
export const ThemeContext = createContext();

const getFromLocalStorage = () => {
  if (typeof window !== "undefined") {
    const value = localStorage.getItem("theme");
    return value || "light";
  }
  return "light";
};

export const ThemeContextProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => getFromLocalStorage());

    const togle = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, togle }}>
      {children}
    </ThemeContext.Provider>
  );
};
