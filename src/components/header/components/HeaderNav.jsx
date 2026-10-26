import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import HeaderNavItems from "./HeaderNavItems";

const HeaderNav = ({ navItems }) => {
  const navRef = useRef(null);
  const { pathname } = useLocation();
  const [activeStyle, setActiveStyle] = useState({ opacity: 0 });

  useLayoutEffect(() => {
    const activeLink = navRef.current?.querySelector('[aria-current="page"]');

    if (!activeLink) {
      setActiveStyle({ opacity: 0 });
      return;
    }

    setActiveStyle({
      left: activeLink.offsetLeft,
      width: activeLink.offsetWidth,
      opacity: 1,
    });
  }, [pathname, navItems]);

  return (
    <nav
      ref={navRef}
      className="relative flex items-center justify-between gap-1 rounded-[56px] w-fit p-1 h-10 bg-(--nav-bg) text-(--white)"
    >
      <div
        className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-(--main-blue) duration-200 ease-in-out"
        style={activeStyle}
      />
      {navItems.map((el) => (
        <HeaderNavItems key={el.path} link={el.path} text={el.title} />
      ))}
    </nav>
  );
};

export default HeaderNav;
