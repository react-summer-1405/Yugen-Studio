import { Dialog } from "radix-ui";
import { X, CalendarDays, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { dateConversion } from "@/utils/dateConversion";

const SessionDetailsDialog = ({ session, open, onClose }) => {
  const { t, i18n } = useTranslation("student");
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-xs z-100 reserve-overlay" />

        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-md bg-(--page-bg) rounded-3xl p-5 z-101 outline-none reserve-sheet">
          <div className="flex items-center justify-between mb-5">
            <Dialog.Title className="text-xl bold">
              {t("schedule.session.title")}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                type="button"
                className="size-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-(--gray-400)/20 transition-all"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          {session && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="size-12 bg-(--main-blue)/10 rounded-xl flex items-center justify-center text-(--main-blue)">
                  <CalendarDays className="size-6" />
                </div>

                <div>
                  <h3 className="bold">{t("schedule.sessionLabel")}</h3>
                  <p className="text-sm text-(--text-secondary)">
                    {dateConversion(session.startDate, "long", locale)}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-1 rounded-2xl border border-(--student-border) p-4 flex flex-col items-center gap-2">
                  <Clock className="size-5 text-(--main-blue)" />
                  <span className="text-sm text-(--text-secondary)">
                    {t("schedule.session.startTime")}
                  </span>
                  <span dir="ltr" className="text-xl bold">
                    {session.startTime}
                  </span>
                </div>

                <div className="flex-1 rounded-2xl border border-(--student-border) p-4 flex flex-col items-center gap-2">
                  <Clock className="size-5 text-(--main-blue)" />
                  <span className="text-sm text-(--text-secondary)">
                    {t("schedule.session.endTime")}
                  </span>
                  <span dir="ltr" className="text-xl bold">
                    {session.endTime}
                  </span>
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default SessionDetailsDialog;
