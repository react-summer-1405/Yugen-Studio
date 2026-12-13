import { useState } from "react";
import CopyLinkIcon from "../../../svg/copyLinkIcon.svg?react";
import { useTranslation } from "react-i18next";

const CopyPageLinkAction = ({ addClass, addClassIcon, isCourse }) => {
  const { t } = useTranslation();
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
      className={`${isCopied ? "bg-(--main-blue)/90 text-white" : "hover:bg-(--main-blue)/10"} ${isCourse ? "flex" : "sm:hidden"} w-fit flex items-center justify-center gap-2 rounded-full border border-(--main-blue) px-3 py-2 h-full text-(--main-blue) duration-100 cursor-pointer  ${addClass}`}
    >
      <CopyLinkIcon
        className={`${isCopied ? "text-(--white)" : "text-(--main-blue)"} ${addClassIcon}`}
      />
      {t(isCopied ? "share.copied" : "share.copyLink")}
    </button>
  );
};
export default CopyPageLinkAction;
