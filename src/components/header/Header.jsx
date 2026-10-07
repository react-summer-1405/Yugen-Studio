import React, { useState } from "react";
import HeaderNav from "./components/HeaderNav";
import HeaderActions from "../../common/components/header-actions/HeaderActions";
import ActionBtn from "../../common/components/ActionBtn";
import MobileMenu from "./components/MobileMenu ";
import HeadLogo from "./components/HeadLogo";
import MenuIconOne from "./svg/menu1.svg?react";
import MenuIconTwo from "./svg/menu2.svg?react";
import MenuIconThree from "./svg/menu3.svg?react";
import Peppe from "./svg/peppe.svg?react";
import BottomArrow from "../../common/svg/bottomArrow.svg?react";

const Header = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  const navItems = [
    { title: "خانه", path: "/" },
    { title: "دوره ها", path: "/courses" },
    { title: "بلاگ ها", path: "/blogs" },
    { title: "درباره ما", path: "/about" },
  ];
  return (
    <header className="relative  flex items-center gap-1 justify-end md:justify-between h-18 w-full px-7">
      <HeadLogo />

      <div className="flex md:hidden items-center gap-2 border border-(--gray-400) rounded-full pr-5 cursor-pointer">
        <div className="w-5 h-5 flex items-center justify-center">
          <BottomArrow/>
        </div>
        <ActionBtn addClass={"scale-[0.8]"}>
          <Peppe />
        </ActionBtn>
      </div>

      <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
        <HeaderNav
          navItems={[...navItems, { title: "ثبت نام یا ورود", path: "/login" }]}
        />
      </div>

      <ActionBtn
        onClick={() => {
          setMenuIsOpen((prev) => !prev);
        }}
        addClass={
          "bg-(--action-bg) md:hidden box-border pl-4 flex flex-col items-end gap-1 justify-center"
        }
      >
        <MenuIconOne />
        <MenuIconTwo />
        <MenuIconThree />
      </ActionBtn>

      <MobileMenu
        navItems={[...navItems, { title: "ارتباط باما", path: "/about" }]}
        isOpen={menuIsOpen}
        closeMenu={() => {
          setMenuIsOpen(false);
        }}
      />

      <HeaderActions />
    </header>
  );
};

export default Header;
