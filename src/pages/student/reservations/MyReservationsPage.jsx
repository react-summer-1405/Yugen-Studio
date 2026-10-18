import { Link } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import ReservationsTollbar from "./components/ReservationsTollbar";
import ActionBtn from "../../../common/components/ActionBtn";
import ViewIcon from "../svg/viewIcon.svg?react";

const courses = [
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    image: "https://placehold.net/building.svg",
    status: false,
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    image: "https://placehold.net/building.svg",
    status: true,
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    image: "https://placehold.net/building.svg",
    status: false,
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    image: "https://placehold.net/building.svg",
    status: true,
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    image: "https://placehold.net/building.svg",
    status: false,
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    image: "https://placehold.net/building.svg",
    status: true,
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
];

const columns = [
  {
    accessorKey: "image",
    header: "#",
    cell: (info) => (
      <div className="size-12 rounded-lg overflow-hidden">
        <img
          src={info.getValue()}
          alt={info.row.original.name}
          className="size-full object-cover"
        />
      </div>
    ),
  },
  { accessorKey: "name", header: "نام دوره" },
  { accessorKey: "teacher", header: "مدرس" },
  { accessorKey: "startDate", header: "تاریخ برگزاری" },
  { accessorKey: "endDate", header: "تاریخ اتمام" },
  {
    accessorKey: "status",
    header: "وضعیت",
    cell: (info) => (
      <span
        className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap ${
          info.getValue() ? "bg-(--main-blue)" : "bg-(--logout-red)"
        }`}
      >
        {info.getValue() ? "تایید شده" : "تایید نشده"}
      </span>
    ),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <Link
        to={`/courses/${row.original.id}`}
        className="text-(--main-blue) hover:opacity-70"
      >
        <ViewIcon className="size-5" />
      </Link>
    ),
  },
  {
    id: "close",
    header: "",
    cell: () => (
      <ActionBtn addClass={"cursor-pointer text-center text-(--logout-red)"}>
        ✖
      </ActionBtn>
    ),
  },
];

const MyReservationsPage = () => {
  return (
    <StudentListLayout
      title="رزرو من"
      toolbar={<ReservationsTollbar />}
      pagination={<Pagination mt={"mt-7"} totalCount={30} rowOfPage={7} />}
    >
      <StudentTable data={courses} columns={columns} />
    </StudentListLayout>
  );
};
export default MyReservationsPage;
