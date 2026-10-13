import { useState } from "react";
import { Popover } from "radix-ui";
import { DayPicker, faIR } from "@daypicker/persian";
import { dateConversion } from "../../../../utils/dateConversion";
import "@daypicker/react/style.css";
import { useFilterParams } from "../../../../hook/useFilterParams";

const CalendarBoxFilter = () => {
  const { setMany } = useFilterParams();
  const [dateRange, setDateRange] = useState();
  const selectedDate =
    dateRange?.from && dateRange?.to
      ? `${dateConversion(dateRange.from)} - ${dateConversion(dateRange.to)}`
      : "انتخاب بازه تاریخی";

  const [isOpen, setIsOpen] = useState(false);

  const handleApply = () => {
    if (!dateRange?.from || !dateRange?.to) return;

    setMany([
      { key: "StartDate", value: dateRange.from.toISOString() },
      { key: "EndDate", value: dateRange.to.toISOString() },
    ]);

    setIsOpen(false)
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
      <Popover.Trigger className="w-full px-3 py-4 text-xs rounded-2xl bg-(--filter-inputs) cursor-pointer">
        {selectedDate}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          sideOffset={5}
          align="start"
          className="z-50 w-fit p-3 rounded-2xl border border-(--gray-400) bg-(--page-bg) shadow-xl"
        >
          <DayPicker
            className="calendar-picker"
            mode="range"
            locale={faIR}
            selected={dateRange}
            onSelect={setDateRange}
            footer={
              dateRange
                ? `از تاریخ ${dateConversion(
                    dateRange.from
                  )} تا ${dateConversion(dateRange.to)}`
                : "بازه ی زمانی را انتخاب کنید"
            }
          />

          <div className="flex items-center  gap-2 mt-4">
            <button
              type="button"
              onClick={handleApply}
              disabled={!dateRange?.from || !dateRange?.to}
              className="flex-1 py-3 rounded-xl bg-(--main-blue) text-xs text-(--white) cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              اعمال فیلتر
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="flex-1 py-3 rounded-xl border text-xs border-(--gray-400) text-(--text-primary) cursor-pointer"
            >
              پاک کردن
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
export default CalendarBoxFilter;
