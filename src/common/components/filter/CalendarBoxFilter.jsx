import { useEffect, useState } from "react";
import { Popover } from "radix-ui";
import { DayPicker as PersianDayPicker, faIR } from "@daypicker/persian";
import { DayPicker as EnglishDayPicker } from "@daypicker/react";
import { dateConversion } from "../../../utils/dateConversion";
import "@daypicker/react/style.css";
import { useFilterParams } from "../../../hook/useFilterParams";
import { useTranslation } from "react-i18next";

const CalendarBoxFilter = () => {
  const { t, i18n } = useTranslation("common");

  const isPersian = i18n.language === "fa";
  const lang = isPersian ? "fa-IR" : "en-US";
  const { setMany, get } = useFilterParams();

  const startDate = get("StartDate");
  const endDate = get("EndDate");

  const [dateRange, setDateRange] = useState(() =>
    startDate && endDate
      ? { from: new Date(startDate), to: new Date(endDate) }
      : undefined,
  );

  useEffect(() => {
    setDateRange(
      startDate && endDate
        ? { from: new Date(startDate), to: new Date(endDate) }
        : undefined,
    );
  }, [startDate, endDate]);

  const selectedDate =
    startDate && endDate
      ? `${dateConversion(new Date(startDate), "long", lang)} - 
        ${dateConversion(new Date(endDate), "long", lang)}`
      : t("filters.calendar.selectRange");

  const [isOpen, setIsOpen] = useState(false);

  const handleApply = () => {
    if (!dateRange?.from || !dateRange?.to) return;

    setMany([
      { key: "StartDate", value: dateRange.from.toISOString() },
      { key: "EndDate", value: dateRange.to.toISOString() },
    ]);

    setIsOpen(false);
  };

  const handleClear = () => {
    setDateRange(undefined);

    setMany([
      { key: "StartDate", value: null },
      { key: "EndDate", value: null },
    ]);

    setIsOpen(false);
  };

  return (
    <Popover.Root
      open={isOpen}
      onOpenChange={() => {
        setIsOpen((prev) => !prev);
      }}
    >
      <Popover.Trigger className="w-full px-3 py-4 text-sm rounded-2xl bg-(--filter-inputs) cursor-pointer">
        {selectedDate}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={5}
          align="start"
          className="z-80 w-fit p-3 rounded-2xl border border-(--gray-400) bg-(--page-bg) shadow-xl"
        >
          {isPersian ? (
            <PersianDayPicker
              className="calendar-picker flex flex-col justify-between min-h-93"
              mode="range"
              locale={faIR}
              dir="rtl"
              selected={dateRange}
              onSelect={setDateRange}
              defaultMonth={dateRange?.from}
              footer={
                dateRange?.from && dateRange?.to
                  ? t("filters.calendar.rangeFrom", {
                      from: dateConversion(dateRange.from),
                      to: dateConversion(dateRange.to),
                    })
                  : t("filters.calendar.selectDateRange")
              }
            />
          ) : (
            <EnglishDayPicker
              className="calendar-picker"
              mode="range"
              dir="ltr"
              selected={dateRange}
              onSelect={setDateRange}
              defaultMonth={dateRange?.from}
              footer={
                dateRange?.from && dateRange?.to
                  ? t("filters.calendar.rangeFrom", {
                      from: dateConversion(dateRange.from, "numeric", lang),
                      to: dateConversion(dateRange.to, "numeric", lang),
                    })
                  : t("filters.calendar.selectDateRange")
              }
            />
          )}

          <div className="flex items-center gap-2 mt-4">
            <button
              type="button"
              onClick={handleApply}
              disabled={!dateRange?.from || !dateRange?.to}
              className="flex-1 py-3 rounded-xl bg-(--main-blue) text-sm sm:text-xs text-(--white) cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t("filters.calendar.apply")}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="flex-1 py-3 rounded-xl border text-sm sm:text-xs border-(--gray-400) text-(--text-primary) cursor-pointer"
            >
              {t("filters.calendar.clear")}
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
export default CalendarBoxFilter;
