import DarkModeBtn from "../DarkModeBtn";

import NotificationSection from "../notification/NotificationSection";

const HeaderActions = ({
  addClass = "hidden md:flex",
  bellAddClass = "border border-(--gray-400) text-(--text-primary) bg-(--surface)",
}) => {

  return (
    <div className={`items-center gap-2 ${addClass}`}>
      <NotificationSection bellAddClass={bellAddClass} />
      <DarkModeBtn />
    </div>
  );
};

export default HeaderActions;
