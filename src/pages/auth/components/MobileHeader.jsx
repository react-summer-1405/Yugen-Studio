import AuthNavLink from "./AuthNavLink";
import HomeBtn from "../svg/homeBtn.svg?react";
import BahrLogo from "../../../common/svg/bahrLogo.svg?react";
import { Link } from "react-router-dom";

const MobileHeader = () => {
  return (
    <div className="lg:hidden w-full flex justify-between">
      <Link to={"/"}>
        <BahrLogo className='h-12'/>
      </Link>
      <AuthNavLink text="صفحه اصلی" path="/" icon={HomeBtn} />
    </div>
  );
};
export default MobileHeader;
