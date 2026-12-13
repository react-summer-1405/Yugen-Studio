import { dateConversion } from "@/utils/dateConversion";
import { CalendarDays, ClipboardList, UploadCloud, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

const HomeworkCard = ({ homework, onUpload }) => {
  const { t, i18n } = useTranslation("student");
  const locale = i18n.resolvedLanguage === "fa" ? "fa-IR" : "en-US";

  return (
    <div className="min-w-0 flex flex-col gap-4 p-5 rounded-2xl border border-(--student-border) bg-(--page-bg)">
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 rounded-xl bg-(--main-blue)/10 text-(--main-blue) flex items-center justify-center">
          <ClipboardList className="size-6" />
        </div>

        <h3 className="min-w-0 truncate bold" title={homework.hwTitle}>
          {homework.hwTitle}
        </h3>
      </div>

      <p className="flex-1 text-sm leading-7 text-(--text-secondary) wrap-break-word">
        {homework.hwDescribe}
      </p>

      <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-(--student-border) text-xs text-(--text-secondary)">
        <div className="flex items-center gap-2 min-w-0">
          <Users className="size-4 shrink-0" />
          <span className="truncate">{homework.groupName}</span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays className="size-4" />
          {dateConversion(homework.homeWorkDate, "long", locale)}
        </div>

        <button
          type="button"
          onClick={() => onUpload(homework)}
          className="w-full py-2.5 rounded-full bg-(--main-blue)/10 text-(--main-blue) flex items-center justify-center gap-2 text-sm bold cursor-pointer transition-all hover:bg-(--main-blue)/20 active:scale-95"
        >
          <UploadCloud className="size-4" />
          {t("homework.upload.title")}
        </button>
      </div>
    </div>
  );
};

export default HomeworkCard;
