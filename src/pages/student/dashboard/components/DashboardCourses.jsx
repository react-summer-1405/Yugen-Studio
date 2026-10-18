import StudentTable from "../../components/table/StudentTable";
import { Link } from "react-router-dom";
import ViewIcon from '../../svg/viewIcon.svg?react'
import TitleSections from "./TitleSections";

const courses = [
  {
    id: 1,
    name: "دوره فیگما",
    teacher: "محمدحسین خلیل‌پور",
    level: "پیشرفته",
    image: "https://placehold.net/building.svg",
    date : '29 اردیبهشت 1403',
  },
  {
    id: 2,
    name: "دوره جاوااسکریپت",
    teacher: "محمدحسین جلال‌لوهی",
    level: "مقدماتی",
    image: "https://placehold.net/building.svg",
    date : '29 اردیبهشت 1403',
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
  { accessorKey: "date", header: "تاریخ برگزاری" },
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
        <ViewIcon className='size-5'/>
      </Link>
    ),
  },
];

const DashboardCourses = () => {
  return (
    <section className="h-full p-4 flex flex-col gap-4 rounded-2xl bg-(--student-card-bg)">
      <TitleSections title={'دوره من'} path={'/student/my-courses'}/>

      <div className="flex-1">
        <StudentTable data={courses} columns={columns} />
      </div>
    </section>
  );
};

export default DashboardCourses;
