import ActionBtn from "../ActionBtn";
import DarkModeBtn from "../DarkModeBtn";
import Bell from "./svg/bell.svg?react";
import BellTwo from "./svg/bell2.svg?react";

const HeaderActions = ({addClass = 'hidden md:flex' , bellAddClass = 'border border-(--gray-400) text-(--text-primary) bg-(--surface)'}) => {
  return (
    <div className={`items-center gap-2 ${addClass}`}>
      <ActionBtn
        addClass={
          `flex flex-col items-center justify-center ${bellAddClass}`
        }
      >
        <Bell className="w-5 h-5" />
        <BellTwo className="w-3 h-1 -mt-0.5" />
      </ActionBtn>

      <DarkModeBtn />
    </div>
  );
};

export default HeaderActions;
