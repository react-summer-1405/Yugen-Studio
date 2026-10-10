import { Link } from "react-router-dom";

const AuthNavLink = ({ text, path, icon: Icon }) => {
  return (
    <Link
      to={path}
      className="w-fit flex items-center gap-2 rounded-full border border-[#DADADA] px-4 py-2 text-[16px] font-medium text-(--main-blue) transition-colors hover:bg-gray-100 cursor-pointer"
    >
      <span className="translate-y-px">{text}</span>
      <Icon className="size-6.5" />
    </Link>
  );
};
export default AuthNavLink;
