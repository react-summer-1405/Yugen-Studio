import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getMySchedules } from "@/core/services/schedule/schedule.service";
import FetchLoading from "@/common/components/FetchLoading";
import RefetchButton from "@/common/components/RefetchButton";
import ScheduleCalendar from "./components/ScheduleCalendar";

const StudentSchedulePage = () => {
  const { t } = useTranslation("student");
  const { userId } = useSelector((state) => state.auth);

  const {
    data: schedules,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["user", "schedules", userId],
    queryFn: getMySchedules,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  //   console.log(schedules);

  return (
    <div className="flex flex-col flex-1 min-w-0 gap-4">
      <h1 className="text-xl bold text-(--text-primary)">
        {t("schedule.title")}
      </h1>
      {isLoading ? (
        <FetchLoading />
      ) : isFetching ? (
        <FetchLoading size="size-2" />
      ) : (
        isError && !schedules && <RefetchButton onClick={refetch} />
      )}
      <ScheduleCalendar schedules={schedules} />
    </div>
  );
};

export default StudentSchedulePage;
