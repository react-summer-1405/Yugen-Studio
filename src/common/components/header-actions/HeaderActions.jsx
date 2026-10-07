import React from "react";
import ActionBtn from "../ActionBtn";
import Moon from "./svg/moon.svg?react";
import Bell from "./svg/bell.svg?react";
import BellTwo from "./svg/bell2.svg?react";

const HeaderActions = () => {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };
  return (
    <div className="hidden md:flex items-center gap-2">
      <ActionBtn addClass={"border border-(--gray-400) text-(--text-primary) flex flex-col items-center bg-(--surface) justify-center"}>
        <Bell className='w-5 h-5'/>
        <BellTwo className='w-3 h-1 -mt-0.5'/>
      </ActionBtn>

      <ActionBtn onClick={toggleDarkMode} addClass={"bg-(--action-bg) flex items-center justify-center"}>
        <Moon className='w-5 h-5'/>
      </ActionBtn>
    </div>
  );
};

export default HeaderActions;
