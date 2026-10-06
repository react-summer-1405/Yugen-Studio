import React from "react";
import HeaderNavItems from "./HeaderNavItems";

const HeaderNav = ({ navItems }) => {
  return (
    <nav className="flex items-center justify-between gap-1 rounded-[56px] w-110 p-1 h-10 bg-(--nav-bg) text-(--white)">
      {navItems.map((el, index) => (
        <HeaderNavItems key={index} link={el.path} text={el.title} />
      ))}
    </nav>
  );
};

export default HeaderNav;
