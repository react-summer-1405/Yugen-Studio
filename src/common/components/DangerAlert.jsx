import { AlertDialog } from "radix-ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const DangerAlert = ({
  icon,
  children,
  onConfirm,
  title,
  desc,
  confirmText,
}) => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation("common");

  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger asChild>{children}</AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay
          className="fixed inset-0 z-100 bg-black/40 backdrop-blur-xs reserve-overlay"
          onClick={() => setOpen(false)}
        />

        <AlertDialog.Content className="reserve-sheet fixed left-1/2 top-1/2 z-101 w-[calc(100%-32px)] max-w-110 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-(--page-bg) px-6 py-8 sm:px-9 sm:py-10 shadow-2xl outline-none">
          <div className="flex flex-col items-center text-center">
            <div className="size-18 rounded-full bg-(--filter-inputs) flex items-center justify-center mb-6">
              {icon}
            </div>

            <AlertDialog.Title className="text-xl sm:text-2xl font-bold text-(--text-primary)">
              {title}
            </AlertDialog.Title>

            <AlertDialog.Description className="mt-3 text-sm sm:text-base text-(--text-secondary)">
              {desc}
            </AlertDialog.Description>

            <div className="flex items-center justify-center gap-4 mt-8 w-full">
              <AlertDialog.Action
                onClick={onConfirm}
                className="flex-1 rounded-full bg-(--logout-red) text-(--white) py-3.5 px-5 bold cursor-pointer transition hover:opacity-85 active:scale-[0.95]"
              >
                {confirmText}
              </AlertDialog.Action>

              <AlertDialog.Cancel className="flex-1 rounded-full bg-(--filter-inputs) text-(--text-primary) py-3.5 px-5 bold cursor-pointer transition hover:opacity-80 active:scale-[0.95]">
                {t("buttons.cancel")}
              </AlertDialog.Cancel>
            </div>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default DangerAlert;
