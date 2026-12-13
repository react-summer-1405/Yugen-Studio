import { useTranslation } from "react-i18next";
import NoCommentsIcon from "../svg/noCommentsIcon.svg?react";

const NoCommentsFoundCard = ({ addClass = "", description }) => {
  const { t } = useTranslation("common");

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 w-full lg:w-81 min-h-56 rounded-3xl bg-(--comment-card-bg) p-5 text-center ${addClass}`}
    >
      <div className="flex p-2 items-center justify-center rounded-3xl bg-(--main-blue)/10">
        <NoCommentsIcon className="size-8 stroke-(--main-blue)" />
      </div>

      <h3 className="text-base bold text-(--text-primary)">
        {t("comments.empty")}
      </h3>

      <p className="w-60 text-sm leading-6 text-(--text-secondary)">
        {description ?? t("comments.emptyDescription")}
      </p>
    </div>
  );
};

export default NoCommentsFoundCard;
