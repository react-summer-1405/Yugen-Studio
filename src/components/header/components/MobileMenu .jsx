import React from "react";
import ActionBtn from "../../../common/components/ActionBtn";
import BahrLogo from "../../../common/svg/bahrLogo.svg?react";
import MobileMenuItems from "./MobileMenuItems";
import MobileMenuFooterItems from "./MobileMenuFooterItems";

const MobileMenu = ({ navItems, isOpen, closeMenu }) => {
  return (
    <aside
      className={`w-screen h-screen bg-(--mobile-menu-bg) text-(--white) md:hidden top-0 p-3 box-border transition-all fixed z-20 duration-700
    ${isOpen ? "left-0 visible" : "invisible -left-200"}`}
    >
      <div className="flex justify-between h-15">
        <div className="w-15 h-15">
          <BahrLogo className="w-full h-full" />
        </div>
        <ActionBtn onClick={closeMenu} addClass={"cursor-pointer text-center"}>✖</ActionBtn>
      </div>

      <ul className="mt-30 px-2">
        {navItems.map((el, index) => (
          <MobileMenuItems key={index} item={el} />
        ))}
      </ul>

      <footer className="border-t border-(--white) h-20 mt-35 block pt-4">
        <ul className="flex items-center justify-center gap-5">
          <MobileMenuFooterItems />
          <MobileMenuFooterItems />
          <MobileMenuFooterItems />
          <MobileMenuFooterItems />
        </ul>
      </footer>
    </aside>
  );
};

export default MobileMenu;
