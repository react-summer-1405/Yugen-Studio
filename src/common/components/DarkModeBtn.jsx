import ActionBtn from "./ActionBtn";
import Moon from "../../common/svg/moon.svg?react";
import Sun from "../../common/svg/sun.svg?react";
import { useState } from "react";
import {
  ThemeAnimationType,
  useModeAnimation,
} from "react-theme-switch-animation";

const DarkModeBtn = () => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  const { ref, toggleSwitchTheme } = useModeAnimation({
    animationType: ThemeAnimationType.CIRCLE,
    duration: 700,
    easing: "ease-in-out",
    globalClassName: "dark",
    isDarkMode: darkMode,
    onDarkModeChange: (isDark) => {
      setDarkMode(isDark);
      localStorage.setItem("theme", isDark ? "dark" : "light");
    },
  });

  return (
    <ActionBtn
      ref={ref}
      onClick={toggleSwitchTheme}
      addClass="bg-(--action-bg) flex items-center justify-center"
    >
      {darkMode ? (
        <Sun className="size-8 text-(--action-icon)" />
      ) : (
        <Moon className="size-5 text-(--action-icon)" />
      )}
    </ActionBtn>
  );
};

export default DarkModeBtn;
