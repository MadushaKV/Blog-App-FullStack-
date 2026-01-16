"use client";

import style from "./ThemeToggle.module.css";
import Image from "next/image";
import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";

export const ThemeToggle = () => {
  const { togle,theme } = useContext(ThemeContext);
  console.log("Current theme:", theme);

  return (
    <div className={style.container} onClick={togle} style={theme === "dark" ? { background: "white"} : { background: "#0f172a"}}>
      <Image src="/moon.png" alt="moon" width={14} height={14} />
      <div className={style.ball} style={theme === "dark" ? {left: 1, background: "#0f172a"} : {right: 1, background: "white"}}></div>
      <Image src="/sun.png" alt="sun" width={14} height={14} />
    </div>
  );
};
