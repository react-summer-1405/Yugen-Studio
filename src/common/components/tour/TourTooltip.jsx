import { useTranslation } from "react-i18next";
import { X } from "lucide-react";

const TourTooltip = ({
  backProps,
  closeProps,
  index,
  isLastStep,
  primaryProps,
  size,
  step,
  tooltipProps,
}) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const labels = isRTL
    ? {
        close: "بستن راهنما",
        back: "قبلی",
        next: "بعدی",
        done: "پایان",
      }
    : {
        close: "Close tour",
        back: "Back",
        next: "Next",
        done: "Done",
      };

  const backButton = index > 0 && (
    <button
      type="button"
      {...backProps}
      className="h-9 px-4 rounded-full border border-(--student-border) text-(--text-primary) text-sm bold cursor-pointer transition-all hover:bg-(--gray-400)/20 active:scale-95"
    >
      {labels.back}
    </button>
  );

  const primaryButton = (
    <button
      type="button"
      {...primaryProps}
      className="h-9 px-4 rounded-full bg-(--main-blue) text-white text-sm bold cursor-pointer transition-all hover:opacity-85 active:scale-95"
    >
      {isLastStep ? labels.done : labels.next}
    </button>
  );

  return (
    <div
      {...tooltipProps}
      dir={isRTL ? "rtl" : "ltr"}
      className="w-[calc(100vw-32px)] max-w-90 rounded-2xl border border-(--student-border) bg-(--page-bg) p-4 text-(--text-primary) shadow-xl"
    >
      <div className="flex items-center justify-between">
        {step.title && <h3 className="text-lg bold">{step.title}</h3>}
        <button
          type="button"
          {...closeProps}
          className="size-8  rounded-full flex items-center justify-center text-(--text-secondary) cursor-pointer transition-colors hover:bg-(--gray-400)/40"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="mt-2 text-(--text-secondary)">
        {step.content}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span
          dir="ltr"
          className="text-xs text-(--text-secondary) tabular-nums"
        >
          {index + 1} / {size}
        </span>

        <div className="flex items-center gap-2">
          {isRTL ? (
            <>
              {primaryButton}
              {backButton}
            </>
          ) : (
            <>
              {backButton}
              {primaryButton}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TourTooltip;
