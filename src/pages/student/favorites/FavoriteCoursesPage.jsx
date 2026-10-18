import { Link } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import ViewIcon from "../svg/viewIcon.svg?react";
import FavoriteToolBar from "./components/FavoriteToolBar";
import ActionBtn from "../../../common/components/ActionBtn";

const courses = [
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    level: "پیشرفته",
    image: "https://placehold.net/building.svg",
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    level: "مقدماتی",
    image: "https://placehold.net/building.svg",
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    level: "پیشرفته",
    image: "https://placehold.net/building.svg",
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    level: "مقدماتی",
    image: "https://placehold.net/building.svg",
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    level: "مقدماتی",
    image: "https://placehold.net/building.svg",
    startDate: "29 اردیبهشت 1403",
    endDate: "29 اردیبهشت 1403",
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    level: "مقدماتی",
    image: "https://placehold.net/building.svg",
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
    accessorKey: "level",
    header: "سطح",
    cell: (info) => (
      <span className="px-3 py-1 rounded-full bg-(--table-level-tb) text-xs text-(--white)">
        {info.getValue()}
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

const FavoriteCoursesPage = () => {
  return (
    <StudentListLayout
      title="دوره های موردعلاقه"
      toolbar={<FavoriteToolBar />}
      pagination={<Pagination mt={"mt-7"} totalCount={30} rowOfPage={7} />}
    >
      <StudentTable data={courses} columns={columns} />
    </StudentListLayout>
  );
};
export default FavoriteCoursesPage;
