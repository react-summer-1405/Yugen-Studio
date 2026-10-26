import { NavLink } from "react-router-dom";

const HeaderNavItems = ({ link, text }) => {
  return (
    <NavLink
      to={link}
      className={({ isActive }) =>
        `relative z-10 whitespace-nowrap text-[16px] font-medium text-(--white) py-1 px-4 rounded-[40px] transition-colors ${isActive ? "" : "hover:bg-white/10"}`
      }
    >
      {text}
    </NavLink>
  );
};

export default HeaderNavItems;
