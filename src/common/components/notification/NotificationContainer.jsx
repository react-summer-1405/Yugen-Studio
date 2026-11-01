import { dateConversion } from "@/utils/dateConversion";
import NotificationItem from "./NotificationItem";

const NotificationContainer = ({ date, notifications }) => {
  const itemsList = notifications.filter(
    (el) => el.insertDate.slice(0, 10) === date,
  );

  if (itemsList.length === 0) return null;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4 w-full my-4">
        <span className="text-xs text-(--text-muted) whitespace-nowrap">
          {dateConversion(date, "long")}
        </span>
        <div className="flex-1 h-0.5 bg-(--gray-400)/50" />
      </div>
      {itemsList.map((item) => (
        <NotificationItem key={item.id} {...item} />
      ))}
    </div>
  );
};

export default NotificationContainer;
