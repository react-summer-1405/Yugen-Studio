import { Dialog } from "radix-ui";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, Copy, CopyCheck, X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const ShareQRCode = () => {
  const { t } = useTranslation("common");
  const pageUrl = window.location.href;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);

      toast.success(t("share.linkCopied"), {
        icon: toastIcon(CopyCheck),
      });
    } catch {
      toast.error(t("share.copyError"), {
        icon: toastIcon(Copy),
      });
    }
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          title={t("share.sharePage")}
          className="size-11 shrink-0 flex items-center justify-center rounded-full border border-(--gray-400) text-(--text-primary) cursor-pointer transition-all hover:text-(--main-blue) hover:border-(--main-blue) active:scale-95"
        >
          <QrCode className="size-5" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-200 bg-black/60 backdrop-blur-xs reserve-overlay" />

        <Dialog.Content
          className="fixed top-1/2 left-1/2 z-201 w-[calc(100%-2rem)] max-w-100 -translate-x-1/2 -translate-y-1/2 rounded-4xl bg-(--page-bg) text-(--text-primary) p-6 shadow-2xl outline-none reserve-sheet"
        >
          <div className="flex items-center justify-between gap-3">
            <Dialog.Title className="text-xl bold">
              {t("share.sharePage")}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="size-9 flex items-center justify-center rounded-full bg-(--filter-inputs) cursor-pointer transition hover:opacity-70 active:scale-95"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-4 text-sm text-center text-(--text-secondary)">
            {t("share.scanCode")}
          </Dialog.Description>
          <div className="my-6 flex justify-center">
            <div className="p-3 rounded-3xl bg-white">
              <QRCodeSVG
                value={pageUrl}
                size={200}
                level="M"
                marginSize={2}
                bgColor="#ffffff"
                fgColor="#171717"
                title={t("share.shareCode")}
              />
            </div>
          </div>
          <div
            dir="ltr"
            className="truncate rounded-xl bg-(--filter-inputs) p-3 text-xs text-(--text-secondary)"
          >
            {pageUrl}
          </div>
          <button
            type="button"
            onClick={handleCopyLink}
            className="mt-4 w-full flex items-center justify-center gap-2 rounded-full bg-(--main-blue) text-white py-3 cursor-pointer transition-all hover:opacity-85 active:scale-[0.98]"
          >
            <Copy className="size-5" />
            {t("share.copyPageLink")}
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ShareQRCode;
