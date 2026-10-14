import React from "react";
import BahrLogo from "../svg/bahrLogo.svg";
import BahrText from "../svg/bahrText.svg";

const MainLogo = ({addClass='' , addClassText = "", addClassLogo }) => {
  return (
    <div className={`w-fit h-10 flex items-center justify-end gap-1 ${addClass}`}>
      <img src={BahrLogo} className={`h-full w-auto ${addClassLogo}`}/>
      <img src={BahrText} alt="آکادمی کد نویسی بحر" className={`h-full w-auto ${addClassText}`}/>
    </div>
  );
};

export default MainLogo;
