import CheckIcon from "../../svg/checkIcon.svg?react";
import BellIcon from "../../svg/bell1.svg?react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { seeNotificationAlert } from "@/core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import { BellOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const NotificationItem = ({ message, seen, insertDate, id }) => {
  const { t, i18n } = useTranslation();
  const time = new Date(insertDate).toLocaleTimeString(
    i18n.language === "fa" ? "fa-IR" : "en-US",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Tehran",
    },
  );

  const queryClient = useQueryClient();

  const { mutate: seeNotification } = useMutation({
    mutationFn: (id) => seeNotificationAlert(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notificationAlerts", "all"],
      });
    },

    onError: () => {
      toast.error(t("notifications.viewError"), {
        icon: toastIcon(BellOff),
      });
    },
  });

  return (
    <div className="flex items-center gap-3 mx-auto bg-(--main-blue)/5 rounded-2xl p-4 w-full">
      <div className="flex items-center justify-center size-12 shrink-0 rounded-2xl bg-(--main-blue)/10">
        <BellIcon className="size-5 text-(--main-blue)" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-(--text-primary)">{message}</p>

        <div className="flex items-center gap-2 mt-2 text-xs">
          <span className="text-(--main-blue)">
            {t(seen ? "notifications.read" : "notifications.unread")}
          </span>
          <span className="text-(--text-muted)">•</span>
          <span className="text-(--text-muted)">{time}</span>
        </div>
      </div>

      {!seen && (
        <button
          onClick={() => seeNotification(id)}
          type="button"
          className="flex items-center justify-center size-9 shrink-0 rounded-full border border-(--gray-400) text-(--text-muted) hover:text-(--main-blue) hover:border-(--main-blue) transition-colors cursor-pointer"
        >
          <CheckIcon className="size-4" />
        </button>
      )}
    </div>
  );
};
export default NotificationItem;
