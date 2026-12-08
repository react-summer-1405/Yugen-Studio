import { dateConversion } from "@/utils/dateConversion";
import NotificationItem from "./NotificationItem";
import { useTranslation } from "react-i18next";

const NotificationContainer = ({ date, notifications }) => {
  const { i18n } = useTranslation();
  const itemsList = notifications
    .filter((el) => el.insertDate.slice(0, 10) === date)
    .sort((a, b) => new Date(b.insertDate) - new Date(a.insertDate));

  if (itemsList.length === 0) return null;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4 w-full my-4">
        <span className="text-xs text-(--text-muted) whitespace-nowrap">
          {dateConversion(
            date,
            "long",
            i18n.language === "fa" ? "fa-IR" : "en-US",
          )}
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
