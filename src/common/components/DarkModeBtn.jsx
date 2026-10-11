import ActionBtn from "./ActionBtn";
import Moon from "./header-actions/svg/moon.svg?react";

const DarkModeBtn = () => {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <ActionBtn
      onClick={toggleDarkMode}
      addClass={"bg-(--action-bg) flex items-center justify-center"}
    >
      <Moon className="w-5 h-5" />
    </ActionBtn>
  );
};
export default DarkModeBtn;
