import { useTranslation } from "react-i18next";
import { GraduationCap, MapPin, Send, ArrowUpRight } from "lucide-react";
import { academyInfo } from "../data/aboutData";
import AcademyMap from "./AcademyMap";

const AcademyAbout = () => {
  const { t } = useTranslation("common");

  const { telegram, telegramPhone, coordinates } = academyInfo;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="size-14 flex items-center justify-center rounded-2xl bg-(--main-blue)/10 text-(--main-blue)">
          <GraduationCap size={28} />
        </div>

        <h2 className="text-2xl font-bold">
          {t("about.academy.title")}
        </h2>

        <p className="text-(--text-secondary) leading-8">
          {t("about.academy.description")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 flex items-start gap-4 rounded-2xl border border-(--gray-400)">
          <div className="size-11 shrink-0 flex items-center justify-center rounded-xl bg-(--main-blue)/10 text-(--main-blue)">
            <MapPin size={22} />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold">
              {t("about.academy.address")}
            </h3>

            <p className="text-sm leading-7 text-(--text-secondary)">
              {t("about.academy.addressValue")}
            </p>
          </div>
        </div>

        <div className="p-5 flex items-start gap-4 rounded-2xl border border-(--gray-400)">
          <div className="size-11 shrink-0 flex items-center justify-center rounded-xl bg-(--main-blue)/10 text-(--main-blue)">
            <Send size={22} />
          </div>

          <div className="flex-1 flex flex-col gap-2">
            <h3 className="font-bold">
              {t("about.academy.contact")}
            </h3>

            {telegram && (
              <a
                dir="ltr"
                href={`https://t.me/${telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit flex items-center gap-1 text-sm text-(--main-blue) hover:underline"
              >
                @{telegram}
                <ArrowUpRight size={14} />
              </a>
            )}

            {telegramPhone && (
              <span dir="ltr" className="w-fit text-sm text-(--text-secondary)">
                {telegramPhone}
              </span>
            )}

            {!telegram && !telegramPhone && (
              <span className="text-sm text-(--text-secondary)">
                {t("about.notAvailable")}
              </span>
            )}
          </div>
        </div>
      </div>

      <AcademyMap coordinates={coordinates} />
    </div>
  );
};

export default AcademyAbout;