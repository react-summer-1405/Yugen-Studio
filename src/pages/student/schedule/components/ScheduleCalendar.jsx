import FullCalendar, { useCalendarController } from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import listPlugin from "@fullcalendar/react/list";
import themePlugin from "@fullcalendar/react/themes/monarch";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/blue.css";
import faLocale from "@fullcalendar/react/locales/fa";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import SessionDetailsDialog from "./SessionDetailsDialog";

const ScheduleCalendar = ({ schedules = [] }) => {
  const [selectedSessionId, setSelectedSessionId] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { i18n } = useTranslation();
  const isPersian = i18n.language === "fa";
  const controller = useCalendarController();
  const navButtonStyle =
    "size-10 rounded-full border border-(--student-border) flex items-center justify-center shrink-0 cursor-pointer hover:bg-(--gray-400)/20 active:scale-95 transition-all";

  const selectedSession = schedules.find(
    (schedule) => schedule.id === selectedSessionId,
  );

  const calendarViews = [
    {
      label: isPersian ? "ماهانه" : "Month",
      value: "dayGridMonth",
    },
    {
      label: isPersian ? "هفتگی" : "Week",
      value: "timeGridWeek",
    },
    {
      label: isPersian ? "لیست" : "List",
      value: "listWeek",
    },
  ];

  const events = schedules.map((schedule) => {
    const endDate = new Date(
      `${schedule.startDate.split("T")[0]}T${schedule.endTime}:00Z`,
    );

    if (schedule.endTime < schedule.startTime) {
      endDate.setUTCDate(endDate.getUTCDate() + 1);
    }

    return {
      id: schedule.id,
      title: isPersian ? "جلسه آموزشی" : "Class Session",
      start: schedule.startDate,
      end: endDate.toISOString(),
    };
  });

  return (
    <>
      <div className="flex items-center justify-between flex-wrap gap-3 md:gap-4 mb-5">
        <h2 className="flex-1 min-w-0 text-base md:text-xl bold">
          {controller.view?.title}
        </h2>

        <div className="flex items-center gap-1 rounded-full border border-(--student-border) p-1 shrink-0 order-3 md:order-0 w-full md:w-auto">
          {calendarViews.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => controller.changeView(item.value)}
              className={`rounded-full px-4 py-2 text-sm cursor-pointer transition-all flex-1 md:flex-none ${
                controller.view?.type === item.value
                  ? "bg-(--main-blue) text-white"
                  : "text-(--text-primary) hover:bg-(--gray-400)/20"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2 flex-1">
          <button
            type="button"
            onClick={() => controller.today()}
            className="h-10 rounded-full border border-(--student-border) px-5 cursor-pointer hover:bg-(--gray-400)/20 active:scale-95 transition-all"
          >
            {isPersian ? "امروز" : "Today"}
          </button>

          <button
            type="button"
            onClick={() => controller.prev()}
            className={navButtonStyle}
          >
            {isPersian ? (
              <ChevronRight className="size-5" />
            ) : (
              <ChevronLeft className="size-5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => controller.next()}
            className={navButtonStyle}
          >
            {isPersian ? (
              <ChevronLeft className="size-5" />
            ) : (
              <ChevronRight className="size-5" />
            )}
          </button>
        </div>
      </div>
      <div className="rounded-2xl border border-(--student-border) p-2 overflow-x-auto min-w-0 max-w-full">
        <div
          className={
            controller.view?.type === "listWeek" ? "w-full" : "min-w-175 w-full"
          }
        >
          <FullCalendar
            eventClick={(info) => {
              setSelectedSessionId(info.event.id);
              setIsDialogOpen(true);
            }}
            className="student-calendar"
            plugins={[dayGridPlugin, timeGridPlugin, listPlugin, themePlugin]}
            controller={controller}
            initialView="dayGridMonth"
            height="auto"
            locale={isPersian ? faLocale : "en"}
            direction={isPersian ? "rtl" : "ltr"}
            firstDay={isPersian ? 6 : 0}
            events={events}
            timeZone="UTC" // ???
            displayEventEnd={true}
            nextDayThreshold="06:00:00"
            eventDisplay="block"
            eventColor="#3772ff"
            eventContrastColor="#ffffff"
            popoverClass="student-calendar bg-(--page-bg)! rounded-2xl! border! border-(--student-border)! p-0.5 shadow-xl!"
            borderless={true}
            views={{
              dayGridMonth: {
                rowEventClass:
                  "bg-(--main-blue)/10! rounded-xl! mx-1! my-0.5! cursor-pointer hover:bg-(--main-blue)/20! transition-colors",
                dayMaxEvents: 3,
                dayCellClass:
                  "bg-(--text-primary)/3! rounded-2xl! border-none! m-0.5!",
                dayCellTopClass: "py-1!",
                dayRowClass: "border-none!",

                eventContent: (info) => (
                  <div className="px-2.5 py-1 flex flex-col gap-0.5 text-(--main-blue)">
                    <span className="bold text-xs truncate">
                      {info.event.title}
                    </span>
                    <span
                      className="text-xs opacity-80"
                      dir={isPersian ? "rtl" : "ltr"}
                    >
                      {info.timeText}
                    </span>
                  </div>
                ),
              },
              timeGridWeek: {
                slotEventOverlap: false,
                columnEventClass:
                  "bg-(--main-blue)/10! rounded-xl! border-none! mx-1! cursor-pointer hover:bg-(--main-blue)/20! transition-colors",

                allDaySlot: false,
                slotDuration: "01:00:0",
                slotMinHeight: 55,

                slotHeaderFormat: {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                },
                eventContent: (info) => (
                  <div
                    title={`${info.event.title} | ${info.timeText}`}
                    className="px-2.5 py-2 flex flex-col gap-0.5 text-(--main-blue)"
                  >
                    <span className="bold text-xs truncate">
                      {info.event.title}
                    </span>

                    <span
                      className="text-xs opacity-90 truncate"
                      dir={isPersian ? "rtl" : "ltr"}
                    >
                      {info.timeText}
                    </span>
                  </div>
                ),
              },
              listWeek: {
                listDayClass:
                  "bg-(--text-primary)/3! rounded-2xl! border-none! mb-3! p-2! flex flex-col! md:flex-row!",
                listDayHeaderClass: "px-3! py-2! bold text-(--text-primary)!",
                listDayHeaderInnerClass: "shrink-0! text-base!",
                listDayBodyClass: "min-w-0! w-full! md:flex-1!",
                listItemEventClass:
                  "bg-(--main-blue)/10! rounded-xl! my-1! px-3! py-2! cursor-pointer hover:bg-(--main-blue)/20! transition-colors",
                listItemEventInnerClass:
                  "flex! flex-col! md:flex-row! items-start! md:items-center! gap-1!",
                listItemEventTitleClass: "bold text-(--main-blue)!",
                listItemEventTimeClass: "text-(--text-secondary)!",
              },
            }}
            eventTimeFormat={{
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
              omitZeroMinute: false,
            }}
          />
          <SessionDetailsDialog
            session={selectedSession}
            open={isDialogOpen}
            onClose={() => setIsDialogOpen(false)}
          />
        </div>
      </div>
    </>
  );
};

export default ScheduleCalendar;
