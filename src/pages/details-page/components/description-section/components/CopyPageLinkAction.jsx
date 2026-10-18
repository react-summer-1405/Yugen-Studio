import { useState } from "react";
import CopyLinkIcon from "../../../svg/copyLinkIcon.svg?react";

const CopyPageLinkAction = () => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyLink = () => {
    setIsCopied(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };
  
  return (
    <button
      type="button"
      onClick={handleCopyLink}
      className={`${isCopied ? "bg-(--main-blue)/90 text-white" : "hover:bg-(--main-blue)/10"} flex items-center justify-center gap-2 rounded-full border border-(--main-blue) w-55 px-5 py-2 text-[16px] text-(--main-blue) duration-100 cursor-pointer`}
    >
      <CopyLinkIcon
        className={isCopied ? "text-(--white)" : "text-(--main-blue)"}
      />
      {isCopied ? "لینک کپی شد!" : "کپی کردن لینک صفحه"}
    </button>
  );
};
export default CopyPageLinkAction;
