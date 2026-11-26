import { Popover } from "radix-ui";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotificationAlerts } from "@/core/services/user/user.service";
import NotificationContent from "./NotificationContent";
import { getListViewState } from "@/utils/getListViewState";
import { useFilterParams } from "@/hook/useFilterParams";
import NotificationBell from "@/components/ui/notification-bell";
import { useSelector } from "react-redux";

const NotificationSection = ({ bellAddClass }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { set } = useFilterParams();
  const isLoggedIn = useSelector((state) => !!state.auth.token);

  const {
    data: notificationAlerts,
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["notificationAlerts", "all"],
    queryFn: getNotificationAlerts,
    select: (response) => response.data,
    enabled: isLoggedIn,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const unSeenNotifications = notificationAlerts?.filter((el) => !el.seen);

  const queryClient = useQueryClient();

  useEffect(() => {
    if (isOpen) {
      queryClient.invalidateQueries({
        queryKey: ["notificationAlerts", "all"],
      });
    }
    if (!isOpen) set({ key: "NotificationFilter", value: "all" });
  }, [isOpen]);

  const hasData = notificationAlerts?.length > 0;
  const itemsStatus = getListViewState({
    isLoading,
    isError,
    isFetching,
    hasData,
  });

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger asChild>
        <NotificationBell
          className={`cursor-pointer ${bellAddClass} ${isOpen && "bg-(--main-blue)/10! text-(--main-blue)! border-(--main-blue)!"} `}
          count={unSeenNotifications?.length}
          max={100}
        />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          dir="rtl"
          align="end"
          sideOffset={12}
          className={`z-500 w-[calc(100vw-24px)] max-w-105 min-h-100 overflow-hidden rounded-3xl border border-(--gray-400) bg-(--page-bg) text-(--text-primary) shadow-xl outline-none hidden md:block ${
            isOpen
              ? "invisible-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          <NotificationContent
            itemsStatus={itemsStatus}
            newNotifications={notificationAlerts}
            unSeenNotifications={unSeenNotifications}
            setOpen={setIsOpen}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default NotificationSection;
