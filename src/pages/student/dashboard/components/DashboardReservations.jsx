import { Link } from "react-router-dom";
import StudentTable from "../../components/table/StudentTable";
import TitleSections from "./TitleSections";
import ViewIcon from "../../svg/viewIcon.svg?react";
import ActionBtn from "../../../../common/components/ActionBtn";

const courses = [
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    image: "https://placehold.net/building.svg",
    status: false,
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    image: "https://placehold.net/building.svg",
    status: true,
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

const DashboardReservations = () => {
  return (
    <section className="h-full p-4 flex flex-col gap-4 rounded-2xl bg-(--student-card-bg)">
      <TitleSections title={"رزرو من"} path={"/student/reservations"} />

      <div className="flex-1">
        <StudentTable data={courses} columns={columns} />
      </div>
    </section>
  );
};
export default DashboardReservations;
