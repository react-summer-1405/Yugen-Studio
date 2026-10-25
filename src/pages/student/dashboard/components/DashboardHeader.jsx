import { useEffect, useState } from "react";
import TimeIcon from "../svg/timeIcon.svg?react";
import CalendarIcon from "../../../../common/svg/calendarIcon.svg?react";
import { useTranslation } from "react-i18next";

const DashboardHeader = ({ firstName, bio, isLoading }) => {
  const { t, i18n } = useTranslation("student");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const date = now.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const time = now.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const dateTimeItems = [
    { label: t("dashboard.header.time"), value: time, icon: TimeIcon },
    { label: t("dashboard.header.date"), value: date, icon: CalendarIcon },
  ];

  const hour = now.getHours();

  const getGreeting = (hour) => {
    if (hour < 12) return t("dashboard.header.greetings.morning");
    if (hour < 14) return t("dashboard.header.greetings.noon");
    if (hour < 17) return t("dashboard.header.greetings.day");
    if (hour < 20) return t("dashboard.header.greetings.evening");
    return t("dashboard.header.greetings.night");
  };

  return (
    <section className="flex flex-col xl:flex-row xl:justify-between gap-6">
      <div className="flex flex-col gap-5 xl:gap-7">
        <div className="xl:flex gap-2">
          <h1 className="bold text-xl xl:text-2xl">
            {t("dashboard.header.welcome", {
              name: firstName ?? "",
              greeting: getGreeting(hour),
            })}
          </h1>
          <p className="mt-1 text-sm text-(--text-secondary)">
            {t("dashboard.header.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-8">
          {dateTimeItems.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="flex size-10 items-center justify-center rounded-full bg-(--student-card-bg)">
                <Icon className="size-5" />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm text-(--text-secondary)">{label}</span>
                <span className="bold">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-100 whitespace-pre-line wrap-break-word line-clamp-5 text-sm leading-7 xl:mt-1 xl:text-base text-center">
        {isLoading && (
          <>
            <div className="w-95 h-5 rounded-md bg-(--skeleton-bg) animate-pulse" />
            <div className="w-50 h-5 mt-2 rounded-md bg-(--skeleton-bg) animate-pulse" />
          </>
        )}
        {!isLoading && <p>{(bio || t("dashboard.header.emptyBio"))}</p>}
      </div>
    </section>
  );
};
export default DashboardHeader;
