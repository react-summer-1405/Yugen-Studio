import ActionBtn from "./ActionBtn";
import Moon from "../../common/svg/moon.svg?react";
import Sun from "../../common/svg/sun.svg?react";
import { useEffect, useState } from "react";

const DarkModeBtn = () => {
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("mode") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("mode", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <ActionBtn
      onClick={toggleDarkMode}
      addClass="bg-(--action-bg) flex items-center justify-center"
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
