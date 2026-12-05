import { useQuery } from "@tanstack/react-query";
import { getStudentPaymentList } from "../../../core/services/user/user.service";
import { useFilterParams } from "../../../hook/useFilterParams";
import { getPageItems } from "../../../utils/getPageItems";
import { getListViewState } from "../../../utils/getListViewState";
import { Link } from "react-router-dom";
import Eye from "@/common/svg/view.svg?react"
import { dateConversion } from "../../../utils/dateConversion";
import StudentListLayout from "../components/StudentListLayout";
import Pagination from "../../../common/components/pagination/Pagination";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import StudentTable from "../components/table/StudentTable";
import SearchBoxFilter from "../../../common/components/filter/SearchBoxFilter";
import { useTranslation } from "react-i18next";

const UserPayment = () => {
  const { t } = useTranslation("courses");

  const {
    data: payments = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["student", "payments"],
    queryFn: () => getStudentPaymentList(),
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
  });

  // console.log(payments);
  const { get } = useFilterParams();
  const filter = {
    pageNumber: Number(get("PageNumber")) || 1,
    rowsOfPage: 6,
    query: get("Query") || "",
  };

  const query = filter.query.toLowerCase().trim();
  const filteredList = payments?.filter(
    (el) =>
      el.course?.title?.toLowerCase().includes(query) ||
      String(el.paymentId ?? "").includes(query),
  );

  const paginationItemsList = getPageItems({
    list: filteredList,
    pageNumber: filter.pageNumber,
    rowsOfPage: filter.rowsOfPage,
  });

  const hasData = filteredList.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  const columns = [
    {
      accessorKey: "course.title",
      header: "نام دوره",
      cell: (info) => (
        <div className="max-w-70 truncate">{info.getValue()}</div>
      ),
    },
    {
      accessorKey: "paid",
      header: "مبلغ پرداخت",
      cell: (info) => info.getValue().toLocaleString(),
    },
    {
      accessorKey: "PeymentDate",
      header: "تاریخ پرداخت",
      cell: (info) => dateConversion(info.getValue(), "long"),
    },
    {
      accessorKey: "paymentId",
      header: "شماره پیگیری",
    },
    {
      accessorKey: "accept",
      header: "وضعیت",
      cell: (info) => (
        <span
          className={`px-3 py-1 rounded-full text-xs text-(--white) ${
            info.getValue() ? "bg-(--main-blue)" : "bg-(--logout-red)"
          }`}
        >
          {info.getValue() ? "تایید شده" : "تایید نشده"}
        </span>
      ),
    },
    {
      accessorKey: "courseId",
      header: "",
      cell: (info) => (
        <Link
          to={`/courses/details/${info.getValue()}`}
          className="text-(--main-blue) hover:opacity-70"
        >
          <Eye className="size-5" />
        </Link>
      ),
    },
  ];

  return (
    <StudentListLayout
      title="پرداخت‌های من"
      toolbar={
        <>
          <div className="w-full sm:w-65 lg:w-80">
            <SearchBoxFilter
              inputPlaceholder={t("filters.searchPlaceholder")}
            />
          </div>
        </>
      }
      pagination={
        <Pagination
          mt="mt-7"
          totalCount={filteredList.length}
          rowOfPage={filter.rowsOfPage}
        />
      }
    >
      {showFetching && <FetchLoading size="size-2" />}
      {showError && <RefetchButton onClick={refetch} />}

      {showSkeleton && (
        <StudentTable columns={columns} skeletonRows={6} isLoading />
      )}

      {showList && (
        <StudentTable data={paginationItemsList} columns={columns} />
      )}

      {showEmpty && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};

export default UserPayment;
