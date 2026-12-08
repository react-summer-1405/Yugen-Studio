import { Link } from "react-router-dom";
import ArrowLeft from "../../../../common/svg/arrowLeft.svg?react";
import { useTranslation } from "react-i18next";

const TitleSections = ({ title, path }) => {
  const { t } = useTranslation("common");

  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="bold text-base">{title}</h2>
      <Link
        to={path}
        className="text-sm text-(--main-blue) transition-all flex items-center justify-center gap-1 hover:gap-2"
      >
        <span>{t("buttons.viewMore")}</span>
        <ArrowLeft className="size-3 ltr:rotate-180" />
      </Link>
    </div>
  );
};

export default TitleSections;
