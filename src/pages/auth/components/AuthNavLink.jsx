import { Link } from "react-router-dom";

const AuthNavLink = ({ text, path, icon: Icon }) => {
  return (
    <Link
      to={path}
      className="w-fit flex ltr:flex-row-reverse items-center gap-2 rounded-full border border-(--input-border) px-4 py-2 text-[16px] font-medium text-(--main-blue) transition-colors hover:bg-(--surface-secondary-hover) cursor-pointer"
    >
      <span className="translate-y-px">{text}</span>
      <Icon className="size-6.5" />
    </Link>
  );
};
export default AuthNavLink;
