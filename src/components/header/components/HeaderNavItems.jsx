import { Link } from "react-router-dom";

const HeaderNavItems = ({ link, text }) => {
  return (
    <Link
      to={link}
      className="whitespace-nowrap text-[16px] font-medium text-(--white) py-1 px-4 rounded-[40px] transition-all hover:bg-(--main-blue)"
    >
      {text}
    </Link>
  );
};

export default HeaderNavItems;
