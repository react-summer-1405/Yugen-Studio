import { useEffect, useState } from "react";
import TimeIcon from "../svg/timeIcon.svg?react";
import CalendarIcon from "../../../../common/svg/calendarIcon.svg?react";

const DashboardHeader = ({ firstName, bio, isLoading }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const date = now.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const time = now.toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const dateTimeItems = [
    { label: "ساعت", value: time, icon: TimeIcon },
    { label: "تاریخ", value: date, icon: CalendarIcon },
  ];

  const hour = now.getHours();

  const getGreeting = (hour) => {
    if (hour < 0) return "شبت";
    if (hour < 12) return "صبحت";
    if (hour < 14) return "ظهرت";
    if (hour < 17) return "روزت";
    if (hour < 20) return "عصرت";
    return "شبت";
  };

  return (
    <section className="flex flex-col xl:flex-row xl:justify-between gap-6">
      <div className="flex flex-col gap-5 xl:gap-7">
        <div className="xl:flex gap-2">
          <h1 className="bold text-xl xl:text-2xl">
            سلام {firstName ?? ""}، {getGreeting(hour)} بخیر 👋
          </h1>
          <p className="mt-1 text-sm text-(--text-secondary)">
            امیدوارم امروز روز خوبی رو داشته باشی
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

      <p className="max-w-100 whitespace-pre-line wrap-break-word line-clamp-5 text-sm leading-7 xl:mt-1 xl:text-base">
        {isLoading && (
          <>
            <div className="w-95 h-5 rounded-md bg-(--skeleton-bg) animate-pulse" />
            <div className="w-50 h-5 mt-2 rounded-md bg-(--skeleton-bg) animate-pulse" />
          </>
        )}
        {!isLoading && (bio || "هنوز بیوگرافی ثبت نشده است.")}
      </p>
    </section>
  );
};
export default DashboardHeader;
