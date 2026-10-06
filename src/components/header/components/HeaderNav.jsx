import React from "react";
import HeaderNavItems from "./HeaderNavItems";

const HeaderNav = () => {
  const navItems = [
    { title: "خانه", path: "/" },
    { title: "دوره ها", path: "/courses" },
    { title: "بلاگ ها", path: "/blogs" },
    { title: "درباره ما", path: "/about" },
    { title: "ثبت نام یا ورود", path: "/login" },
  ];

  // flex items-center justify-center h-10 px-4 whitespace-nowrap font-medium rounded-full 

  return (
  <nav className="hidden md:flex items-center justify-between gap-1 rounded-[56px] w-110 p-1 h-10 bg-(--header-nav-bg)">
    {navItems.map((el , index)=> (<HeaderNavItems key={index} link={el.path} text={el.title}/>))}
  </nav>
  );
};

export default HeaderNav;
