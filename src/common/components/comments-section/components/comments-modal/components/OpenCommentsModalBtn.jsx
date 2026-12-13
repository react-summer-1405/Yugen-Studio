import ArrowDown from "@/common/svg/arrowDown.svg?react";
import { useTranslation } from "react-i18next";

const OpenCommentsModalBtn = ({
  onClick,
  addClass = "mx-auto rounded-full bg-(--action-bg) px-4 py-3 lg:py-2 text-(--action-icon) cursor-pointer duration-100 hover:opacity-85",
  showArrow = false,
}) => {
  const { t } = useTranslation();

  return (
    <button onClick={onClick} type="button" className={addClass}>
      {t("buttons.viewMore")}
      {showArrow && (
        <ArrowDown className="size-4 rtl:rotate-90 ltr:-rotate-90" />
      )}
    </button>
  );
};
export default OpenCommentsModalBtn;
