import { useQuery } from "@tanstack/react-query";
import { getMyTickets } from "../../../core/services/ticket/ticket.service";
import { MessagesSquare, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { dateConversion } from "../../../utils/dateConversion";
import StudentTable from "../components/table/StudentTable";
import StudentListLayout from "../components/StudentListLayout";
import { getListViewState } from "../../../utils/getListViewState";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";

const TicketsPage = () => {
  const {
    data: tickets,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["ticket", "myTickets"],
    queryFn: () =>
      getMyTickets({
        pageNumber: 0,
        perPage: 100,
      }),
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
  });

  console.log(tickets);

  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData: Boolean(tickets?.length),
    });

  const columns = [
    {
      accessorKey: "problem",
      header: "موضوع تیکت",
    },
    {
      accessorKey: "insetDate",
      header: "تاریخ ثبت",
      cell: (info) => dateConversion(info.getValue(), "long"),
    },
    {
      accessorKey: "updateDate",
      header: "آخرین بروزرسانی",
      cell: (info) => dateConversion(info.getValue(), "long"),
    },
    {
      accessorKey: "isDone",
      header: "وضعیت",
      cell: (info) => {
        const { isDone, supporterId } = info.row.original;

        return (
          <span
            className={`px-3 py-1.5 rounded-full text-sm ${
              isDone
                ? "bg-(--gray-400) text-(--text-secondary)"
                : supporterId
                  ? "bg-(--main-blue)/10 text-(--main-blue)"
                  : "bg-amber-500/10 text-amber-500"
            }`}
          >
            {isDone
              ? "بسته شده"
              : supporterId
                ? "در حال بررسی"
                : "در انتظار پذیرش"}
          </span>
        );
      },
    },
    {
      id: "actions",
      cell: (info) => (
        <Link
          to={`chat/${info.row.original.id}`}
          className="size-10 mx-auto flex items-center justify-center rounded-full bg-(--surface-secondary) hover:text-(--main-blue) transition active:scale-95"
        >
          <MessagesSquare className="size-5" />
        </Link>
      ),
    },
  ];

  return (
    <StudentListLayout
      title="تیکت‌های من"
      toolbar={
        <Link
          to="create"
          className="w-fit px-5 py-3 rounded-full flex items-center gap-2 text-(--white) bg-(--main-blue) transition hover:opacity-80"
        >
          <Plus className="size-5" />
          ایجاد تیکت
        </Link>
      }
    >
      {showFetching && <FetchLoading />}

      {showError && <RefetchButton onClick={refetch} />}

      {showEmpty && (
        <p className="py-10 text-center text-(--text-secondary)">
          هنوز تیکتی ثبت نکرده‌اید.
        </p>
      )}

      {(showSkeleton || showList) && (
        <StudentTable
          columns={columns}
          data={tickets ?? []}
          isLoading={showSkeleton}
        />
      )}
    </StudentListLayout>
  );
};
export default TicketsPage;
