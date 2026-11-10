import ActionBtn from "./ActionBtn";
import Moon from "../../common/svg/moon.svg?react";
import Sun from "../../common/svg/sun.svg?react";
import { useEffect, useState } from "react";
import {
  ThemeAnimationType,
  useModeAnimation,
} from "react-theme-switch-animation";

const DarkModeBtn = () => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("mode") === "dark",
  );

  const { ref, toggleSwitchTheme, isDarkMode } = useModeAnimation({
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

  useEffect(() => {
    console.log(isDarkMode);
  }, [isDarkMode]);

  return (
    <ActionBtn
      ref={ref}
      onClick={toggleSwitchTheme}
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
