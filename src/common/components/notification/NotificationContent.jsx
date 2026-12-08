import { useFilterParams } from "@/hook/useFilterParams";
import { createNotifListByDate } from "@/utils/createNotifListByDate";
import NotificationContainer from "./NotificationContainer";
import NotificationSkeleton from "./NotificationSkeleton";
import FetchLoading from "../FetchLoading";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { seeNotificationAlert } from "@/core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import { BellRing, BellOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const NotificationContent = ({
  newNotifications,
  unSeenNotifications,
  setOpen,
  itemsStatus,
}) => {
  const { t } = useTranslation();
  const { set, get } = useFilterParams();
  const show = get("NotificationFilter") || "all";
  const dateList = createNotifListByDate(newNotifications).sort(
    (a, b) => new Date(b) - new Date(a),
  );
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    itemsStatus;

  const queryClient = useQueryClient();

  const { mutate: readAll, isPending: isReadAllNotifsPending } = useMutation({
    mutationFn: () =>
      Promise.allSettled(
        unSeenNotifications.map((item) => seeNotificationAlert(item.id)),
      ),

    onSuccess: () => {
      toast.success(t("notifications.allRead"), {
        icon: toastIcon(BellRing),
      });
      queryClient.invalidateQueries({
        queryKey: ["notificationAlerts", "all"],
      });
    },
    onError: () =>
      toast.error(t("notifications.markReadError"), {
        icon: toastIcon(BellOff),
      }),
  });

  const totalCount = newNotifications?.length ?? 0;
  const unreadCount = unSeenNotifications?.length ?? 0;

  return (
    <>
      <div className="border-b border-(--gray-400) p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl bold">{t("notifications.title")}</h2>
            <span className="rounded-full bg-(--main-blue)/10 px-3 py-1 text-xs text-(--main-blue)">
              {t("notifications.new", { count: unreadCount })}
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-4xl text-(--text-muted) transition-colors hover:text-(--text-primary) cursor-pointer"
          >
            ×
          </button>
        </div>

        <p className="mt-3 text-sm text-(--text-secondary)">
          {t("notifications.subtitle")}
        </p>

        <div className="flex flex-row-reverse justify-between items-end">
          <button
            className="cursor-pointer p-2 hover:bg-(--filter-inputs) transition-colors rounded-full text-sm size-fit text-(--main-blue)"
            onClick={readAll}
          >
            {t("notifications.markAllRead")}
          </button>
          <div className="w-fit mt-7 flex items-center gap-1 rounded-full bg-(--filter-inputs) p-1">
            <button
              onClick={() => set({ key: "NotificationFilter", value: "all" })}
              className={`rounded-full px-4 py-2 text-xs cursor-pointer ${show === "all" && "bg-(--main-blue) text-(--white)"}`}
            >
              {t("notifications.allCount", { count: totalCount })}
            </button>
            <button
              onClick={() =>
                set({ key: "NotificationFilter", value: "unread" })
              }
              className={`rounded-full px-3 py-2 text-xs cursor-pointer ${show === "unread" && "bg-(--main-blue) text-(--white)"}`}
            >
              {t("notifications.unreadCount", { count: unreadCount })}
            </button>
          </div>
        </div>
      </div>

      {(showFetching || isReadAllNotifsPending) && (
        <FetchLoading size="size-2" />
      )}
      <section className="flex flex-col gap-3 py-5 px-2 overflow-y-auto max-h-100 student-scroll">
        {showSkeleton && <NotificationSkeleton />}
        {showError && (
          <span className="text-center text-(--text-muted)">
            {t("notifications.fetchError")}
          </span>
        )}
        {showEmpty && (
          <span className="text-center text-(--text-muted)">
            {t("notifications.empty")}
          </span>
        )}
        {showList &&
          show == "all" &&
          dateList?.map((date, index) => (
            <NotificationContainer
              key={index}
              date={date}
              notifications={newNotifications}
            />
          ))}
        {showList &&
          show == "unread" &&
          dateList?.map((date, index) => (
            <NotificationContainer
              key={index}
              date={date}
              notifications={unSeenNotifications}
            />
          ))}
      </section>

      <div className="flex items-center justify-between border-t border-(--gray-400) px-5 py-4 text-xs text-(--text-muted)">
        <span>{t("notifications.notification", { count: totalCount })}</span>
        <span>{t("notifications.newestFirst")}</span>
      </div>
    </>
  );
};

export default NotificationContent;
