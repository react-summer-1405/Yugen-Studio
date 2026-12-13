import { useTranslation } from "react-i18next";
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
  const { t, i18n } = useTranslation("student");
  const locale = i18n.resolvedLanguage === "fa" ? "fa-IR" : "en-US";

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
      header: t("tickets.createForm.subject"),
    },
    {
      accessorKey: "insetDate",
      header: t("tickets.createdAt"),
      cell: (info) => dateConversion(info.getValue(), "long", locale),
    },
    {
      accessorKey: "updateDate",
      header: t("tickets.updatedAt"),
      cell: (info) => dateConversion(info.getValue(), "long", locale),
    },
    {
      accessorKey: "isDone",
      header: t("dashboard.reservations.table.status"),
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
              ? t("tickets.closed")
              : supporterId
                ? t("tickets.inProgress")
                : t("tickets.awaiting")}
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
      title={t("tickets.title")}
      toolbar={
        <Link
          to="create"
          className="w-fit px-5 py-3 rounded-full flex items-center gap-2 text-(--white) bg-(--main-blue) transition hover:opacity-80"
        >
          <Plus className="size-5" />
          {t("tickets.create")}
        </Link>
      }
    >
      {showFetching && <FetchLoading />}

      {showError && <RefetchButton onClick={refetch} />}

      {showEmpty && (
        <p className="py-10 text-center text-(--text-secondary)">
          {t("tickets.empty")}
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
