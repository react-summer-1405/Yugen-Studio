import ActionBtn from "./ActionBtn";
import Moon from "../../common/svg/moon.svg?react";
import Sun from "../../common/svg/sun.svg?react";
import { useState } from "react";
// import { useEffect, useState } from "react";

const DarkModeBtn = () => {
  const [isDarkMode, setIsDarkMode] = useState(
    document.documentElement.classList.contains("dark"),
  );

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ActionBtn
      onClick={toggleDarkMode}
      addClass={"bg-(--action-bg) flex items-center justify-center"}
    >
      {isDarkMode ? (
        <Sun className="size-8 text-(--action-icon)" />
      ) : (
        <Moon className="size-5 text-(--action-icon)" />
      )}
    </ActionBtn>
  );
};
export default DarkModeBtn;
