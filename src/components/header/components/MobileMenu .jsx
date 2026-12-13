import ActionBtn from "../../../common/components/ActionBtn";
import BahrLogo from "../../../common/svg/bahrLogo.svg?react";
import MobileMenuItems from "./MobileMenuItems";
import SocialGroupLinks from "../../../common/components/SocialGroupLinks";

const MobileMenu = ({ navItems, isOpen, closeMenu }) => {
  return (
    <aside
      className={`w-full h-full bg-(--mobile-menu-bg) text-(--white) md:hidden top-0 inset-e-0 p-3 box-border transition-all fixed z-20 duration-700 flex flex-col gap-10 ${
        isOpen
          ? "translate-x-0 visible"
          : "invisible rtl:-translate-x-full ltr:translate-x-full"
      }`}
    >
      <div className="flex justify-between h-15">
        <div className="w-15 h-15">
          <BahrLogo className="w-full h-full" />
        </div>
        <ActionBtn onClick={closeMenu} addClass={"cursor-pointer text-center"}>
          ✖
        </ActionBtn>
      </div>

      <ul className="mt-30 px-2 flex-1">
        {navItems.map((el, index) => (
          <MobileMenuItems key={index} item={el} onClick={closeMenu} />
        ))}
      </ul>

      <footer className="border-t border-(--white) w-[95%] mx-auto h-20 block pt-4  pb-10">
        <SocialGroupLinks />
      </footer>
    </aside>
  );
};

export default MobileMenu;
