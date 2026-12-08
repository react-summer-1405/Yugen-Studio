import { setCardImageUrl } from "@/utils/setCardImageUrl";
import RatingStar from "../../../svg/star.svg?react";
import { useTranslation } from "react-i18next";

const ReserveCard = ({ reserveInfo }) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const {
    title,
    teacherName,
    currentRate,
    cost,
    imageAddress,
    courseStatusName,
    courseLevelName,
  } = reserveInfo;

  return (
    <article className="mx-auto my-auto flex w-75 flex-col gap-3 reserve-card">
      <div className="relative aspect-[1.1/1] w-full overflow-hidden rounded-3xl bg-(--service-bg)">
        <img
          src={setCardImageUrl(imageAddress)}
          alt="card photo"
          className="h-full w-full object-cover"
        />

        <div className="absolute top-3 inset-s-3 flex items-center gap-1">
          <span className="rounded-full bg-(--badge-red) px-3 py-1 text-sm text-white">
            {courseStatusName}
          </span>
          <span className="rounded-full bg-(--badge-blue) px-3 py-1 text-sm text-white">
            {courseLevelName}
          </span>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-(--text-primary)">{title}</h3>

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-(--text-secondary)  text-sm">
            {teacherName}
          </span>

          <span className="items-center flex rtl:flex-row-reverse mb-1">
            <span className="mr-1.5 text-sm translate-y-0.75">
              ( {currentRate} )
            </span>

            {[...Array(5)].map((_, index) => (
              <RatingStar
                key={index}
                className={
                  index > currentRate ? "text-yellow-300" : "text-(--gray-400)"
                }
              />
            ))}
          </span>
        </div>

        <span className="flex items-center gap-1 text-xl font-bold ltr:flex-row-reverse text-(--text-primary)">
          {cost.toLocaleString(locale)}
          <span className="font-normal text-base">{t("currency.toman")}</span>
        </span>
      </div>
    </article>
  );
};

export default ReserveCard;
