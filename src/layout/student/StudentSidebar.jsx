import { Link, NavLink, useNavigate } from "react-router-dom";
import MainLogo from "../../common/components/MainLogo";
import Dashboard from "./svg/dashboard.svg?react";
import Course from "./svg/course.svg?react";
import Book from "./svg/book.svg?react";
import Books from "./svg/books.svg?react";
import Library from "./svg/library.svg?react";
import UserSquare from "./svg/user-square.svg?react";
import MoneySend from "./svg/money-send.svg?react";
import Logout from "./svg/logout.svg?react";
import { toast } from "@/components/ui/toast";
import { removeItemFromStorages } from "../../utils/removeItemFromStorages";
import { useDispatch } from "react-redux";
import { logout } from "../../core/store/slices/authSlice";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import HomeIcon from "../../pages/auth/svg/HomeBtn.svg?react";
import DangerAlert from "@/common/components/DangerAlert";
import LogoutConfirmIcon from "./svg/LogoutConfirmIcon.svg?react";
import SecurityIcon from "./svg/security-settings.svg?react";
import AccountsModal from "./components/AccountsModal/AccountsModal";
import { getUserAccounts } from "@/core/services/user/user.service";
import MultiAccountIcon from "./svg/multiAccount.svg?react";
import {
  MessagesSquare,
  CalendarDays,
  LogOut,
  ClipboardList,
} from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const StudentSidebar = ({ onClick }) => {
  const { t, i18n } = useTranslation("student");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const sidebarItems = [
    {
      text: t("sidebar.dashboard"),
      path: "/student/dashboard",
      Icon: Dashboard,
    },
    { text: t("sidebar.myCourses"), path: "/student/my-courses", Icon: Course },
    {
      text: t("sidebar.reservations"),
      path: "/student/reservations",
      Icon: Book,
    },
    {
      text: t("sidebar.favoriteCourses"),
      path: "/student/favorites/courses",
      Icon: Books,
    },
    {
      text: t("sidebar.favoriteBlogs"),
      path: "/student/favorites/blogs",
      Icon: Library,
    },
    {
      text: t("sidebar.schedule"),
      path: "/student/schedule",
      Icon: CalendarDays,
    },
    {
      text: t("sidebar.homework"),
      path: "/student/homework",
      Icon: ClipboardList,
    },
    { text: t("sidebar.profile"), path: "/student/profile", Icon: UserSquare },
    { text: t("sidebar.payments"), path: "/student/payments", Icon: MoneySend },
    {
      text: t("sidebar.tickets"),
      path: "/student/tickets",
      Icon: MessagesSquare,
    },
  ];

  const queryClient = useQueryClient();

  const handleLogout = () => {
    removeItemFromStorages("token");
    removeItemFromStorages("userId");
    removeItemFromStorages("rememberMe");
    dispatch(logout());
    queryClient.clear();

    toast.success(t("sidebar.logoutSuccess"), {
      icon: toastIcon(LogOut),
    });
    navigate("/", { replace: true });
  };

  const { data: accounts, isLoading: isAccountsLoading } = useQuery({
    queryKey: ["user", "accounts"],
    queryFn: getUserAccounts,
    select: (response) => response.data.accounts,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  return (
    <div className="h-full min-h-0 px-3 py-6 flex flex-col justify-between text-(--white)">
      <div className="flex-1 min-h-0 flex flex-col">
        <div dir='rtl' className="flex justify-start lg:justify-center">
          <MainLogo addClass="h-8!" />
        </div>
        <nav
          dir="ltr"
          className="student-sidebar-scroll flex flex-col gap-1 mt-6 min-h-0 overflow-y-auto overflow-x-hidden"
        >
          <div dir={i18n.dir()} className="flex flex-col gap-2 ms-1">
            <Link
              to="/"
              onClick={onClick}
              className="px-3 py-3 rounded-xl lg:hidden flex items-center gap-3 text-lg transition-colors hover:bg-(--white)/5 hover:text-(--main-blue)"
            >
              <HomeIcon className="size-5.5" />
              <span>{t("header.home")}</span>
            </Link>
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
                <Icon className="size-5.5" />
                <span>{text}</span>
              </NavLink>
            ))}
            <hr className="border border-(--gray-400)/30 rounded-full w-full" />
            <NavLink
              to="/student/security"
              className={({ isActive }) =>
                `px-3 py-3 rounded-xl flex gap-3 text-lg transition-colors ${
                  isActive
                    ? "bg-(--white)/10 text-(--main-blue)"
                    : "hover:bg-(--white)/5 hover:text-(--main-blue)"
                }`
              }
            >
              <SecurityIcon className="size-5 mt-0.5" />
              <span>{t("sidebar.security")}</span>
            </NavLink>
          </div>
        </nav>
      </div>
      <div className="shrink-0 flex flex-col gap-4 mt-4 mb-2">
        <AccountsModal
          accounts={accounts}
          isAccountsLoading={isAccountsLoading}
          handleLogout={handleLogout}
        >
          <button className="px-5 py-3 mt-auto flex items-center justify-start gap-4 rounded-full border border-(--white) text-(--white) transition-all hover:bg-(--white)/5 cursor-pointer active:scale-[0.95]">
            <MultiAccountIcon className="size-5.5" />
            <span>{t("sidebar.accounts")}</span>
          </button>
        </AccountsModal>
        <DangerAlert
          onConfirm={handleLogout}
          title={t("sidebar.logoutConfirm")}
          desc={t("sidebar.logoutDescription")}
          confirmText={t("sidebar.logoutSite")}
          icon={<LogoutConfirmIcon />}
        >
          <button className="px-4 py-3 mt-auto flex items-center justify-center gap-2 rounded-full border border-(--logout-red) text-(--logout-red) transition-all hover:bg-(--logout-red)/10 cursor-pointer active:scale-[0.95]">
            <Logout className="size-5.5" />
            <span>{t("sidebar.logout")}</span>
          </button>
        </DangerAlert>
      </div>
    </div>
  );
};

export default StudentSidebar;
