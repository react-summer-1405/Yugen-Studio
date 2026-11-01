import { useFilterParams } from "@/hook/useFilterParams";
import { createNotifListByDate } from "@/utils/createNotifListByDate";
import NotificationContainer from "./NotificationContainer";
import NotificationSkeleton from "./NotificationSkeleton";
import FetchLoading from "../FetchLoading";

const NotificationContent = ({ newNotifications, setOpen, itemsStatus }) => {
  const { set, get } = useFilterParams();
  const unSeenNotifications = newNotifications?.filter((el) => !el.seen);
  const show = get("NotificationFilter") || "all";
  const dateList = createNotifListByDate(newNotifications).sort(
    (a, b) => new Date(b) - new Date(a),
  );
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    itemsStatus;

  return (
    <>
      <div className="border-b border-(--gray-400) p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl bold">اعلان‌ها</h2>
            <span className="rounded-full bg-(--main-blue)/10 px-3 py-1 text-xs text-(--main-blue)">
              {unSeenNotifications?.length} جدید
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
          از آخرین فعالیت‌های حسابت باخبر باش.
        </p>

        <div className="w-fit mt-7 flex items-center gap-1 rounded-full bg-(--filter-inputs) p-1">
          <button
            onClick={() => set({ key: "NotificationFilter", value: "all" })}
            className={`rounded-full px-4 py-2 text-xs ${show === "all" && "bg-(--main-blue) text-(--white)"}`}
          >
            همه ({newNotifications?.length})
          </button>
          <button
            onClick={() => set({ key: "NotificationFilter", value: "unread" })}
            className={`rounded-full px-3 py-2 text-xs ${show === "unread" && "bg-(--main-blue) text-(--white)"}`}
          >
            خوانده‌نشده ({unSeenNotifications?.length})
          </button>
        </div>
      </div>

      {showFetching && <FetchLoading size="size-2" />}
      <section className="flex flex-col gap-3 py-5 px-2 overflow-y-auto max-h-100 student-scroll">
        {showSkeleton && <NotificationSkeleton />}
        {showError && (
          <span className="text-center text-(--text-muted)">
            خطا در دریافت اعلان‌ها
          </span>
        )}
        {showEmpty && (
          <span className="text-center text-(--text-muted)">
            اعلانی وجود ندارد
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
        <span>{newNotifications?.length} اعلان</span>
        <span>جدیدترین‌ها در ابتدا</span>
      </div>
    </>
  );
};

export default NotificationContent;
