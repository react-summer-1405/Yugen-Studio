import ShareQRCode from "@/common/components/ShareQRCode";
import { useTranslation } from "react-i18next";

const DetailHeader = ({ fullName, courses }) => {
  const { t } = useTranslation();

  return (
    <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-(--service-bg) rounded-3xl overflow-hidden p-6 md:p-10 max-w-300 mx-auto ">
      <div className="w-full md:w-1/2 flex flex-col items-start gap-5">
        <span className="text-base bold text-(--main-blue)">
          {t("teachers.details.profile")}
        </span>

        <div className="flex items-center gap-4">
          <h1 className="text-3xl md:text-4xl bold">{fullName}</h1>
          <ShareQRCode />
        </div>

        <p className="text-sm text-(--main-blue)">
          {t("teachers.details.role")}
        </p>

        <p className="text-sm text-(--text-secondary)">
          {t("teachers.details.description")}
        </p>
        <span className="text-xs text-(--text-muted)">
          {t("teachers.details.availableCount", {
            count: courses?.length ?? 0,
          })}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="h-55 min-w-50 max-w-80 rounded-2xl overflow-hidden bg-(--main-blue)/10 shadow-md">
          <img
            src="https://static.vecteezy.com/system/resources/previews/022/149/526/non_2x/closeup-of-male-teacher-with-beard-glasses-books-and-apple-vector.jpg"
            alt={fullName}
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
export default DetailHeader;
