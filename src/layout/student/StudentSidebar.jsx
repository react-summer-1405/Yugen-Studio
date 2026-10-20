import { NavLink, useNavigate } from "react-router-dom";
import MainLogo from "../../common/components/MainLogo";
import Dashboard from "./svg/dashboard.svg?react";
import Course from "./svg/course.svg?react";
import Book from "./svg/book.svg?react";
import Books from "./svg/books.svg?react";
import Library from "./svg/library.svg?react";
import UserSquare from "./svg/user-square.svg?react";
import MoneySend from "./svg/money-send.svg?react";
import Logout from "./svg/logout.svg?react";
import { toast } from "react-toastify";
import { removeItemFromStorages } from "../../utils/removeItemFromStorages";
import { useDispatch } from "react-redux";
import { logout } from "../../core/store/slices/authSlice";

const sidebarItems = [
  { text: "داشبورد", path: "/student/dashboard", Icon: Dashboard },
  { text: "دوره من", path: "/student/my-courses", Icon: Course },
  { text: "رزرو من", path: "/student/reservations", Icon: Book },
  {
    text: "دوره های موردعلاقه",
    path: "/student/favorites/courses",
    Icon: Books,
  },
  {
    text: "بلاگ های موردعلاقه",
    path: "/student/favorites/blogs",
    Icon: Library,
  },
  { text: "پروفایل", path: "/student/profile", Icon: UserSquare },
  { text: "پرداخت ها", path: "/student/payments", Icon: MoneySend },
];

const StudentSidebar = ({ onClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handelLogout = () => {
    removeItemFromStorages("token");
    removeItemFromStorages("userId");
    dispatch(logout());

    toast.success("از حساب خود خارج شدید");
    navigate("/", { replace: true });
  };

  return (
    <div className="h-full px-4 py-6 flex flex-col text-(--white)">
      <div className="flex justify-start lg:justify-center ">
        <MainLogo addClass="h-8!" />
      </div>

      <nav className="flex flex-col gap-2 mt-10">
        {sidebarItems.map(({ text, path, Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onClick}
            className={({ isActive }) =>
              `px-3 py-3 rounded-xl flex items-center gap-3 text-lg transition-colors ${
                isActive
                  ? "bg-(--white)/10 text-(--main-blue)"
                  : "hover:bg-(--white)/5 hover:text-(--main-blue)"
              }`
            }
          >
            <Icon className="size-5" />
            <span>{text}</span>
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handelLogout}
        className="px-4 py-3 mt-auto flex items-center justify-center gap-2 rounded-full border border-(--logout-red) text-(--logout-red) transition-all hover:bg-(--logout-red)/10 cursor-pointer active:scale-[0.95]"
      >
        <Logout className="size-5" />
        <span>خروج از حساب کاربری</span>
      </button>
    </div>
  );
};

export default StudentSidebar;
