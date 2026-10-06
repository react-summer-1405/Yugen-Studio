import React from "react";
import BahrLogo from "../svg/bahrLogo.svg?react";
import BahrText from "../svg/bahrText.svg?react";

const HeadLogo = ({addClass , addClassText = "lg:block" }) => {
  return (
    <div className={`w-fit h-10 flex items-center justify-end gap-1 ml-auto md:m-0 ${addClass}`}>
      <BahrLogo className="h-8 w-auto"/>
      <BahrText className={`h-full w-auto hidden ${addClassText}`}/>
    </div>
  );
};

export default HeadLogo;
