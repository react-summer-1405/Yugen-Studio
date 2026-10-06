import React from "react";
import { Link } from "react-router-dom";
import bahrLogo from './svg/bahrLogo.svg'
import bahrText from './svg/bahrText.svg'
import HeaderNav from "./components/HeaderNav";
import HeaderActions from "../../common/header-actions/HeaderActions";

const Header = () => {
  return (
    <header className="flex items-center justify-between h-18 w-full px-7">
      <Link to={"/"} className="w-fit h-10 flex items-center justify-end gap-1">
        <img className="h-full w-auto" src={bahrText} alt="" />
        <img className="h-8 w-auto" src={bahrLogo} alt="" />
      </Link>

      <HeaderNav/>

      <HeaderActions/>
    </header>
  );
};

export default Header;
