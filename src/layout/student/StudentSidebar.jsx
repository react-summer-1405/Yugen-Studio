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
import { MessagesSquare } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { CalendarDays, LogOut } from "lucide-react";

const StudentSidebar = ({ onClick }) => {
  const { t } = useTranslation("student");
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

  console.log(accounts);

  return (
    <div className="h-full px-4 py-6 flex flex-col justify-between text-(--white)">
      <div>
        <div className="flex justify-start lg:justify-center">
          <MainLogo addClass="h-8!" />
        </div>
        <nav className="flex flex-col gap-2 mt-10">
          <Link
            to={"/"}
            onClick={onClick}
            className={`px-3 py-3 rounded-xl lg:hidden flex items-center gap-3 text-lg transition-colors hover:bg-(--white)/5 hover:text-(--main-blue`}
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
            <span>تنظیمات امنیتی</span>
          </NavLink>
        </nav>
      </div>
      <div className="flex flex-col gap-4 mb-2">
        <AccountsModal
          accounts={accounts}
          isAccountsLoading={isAccountsLoading}
          handleLogout={handleLogout}
        >
          <button className="px-5 py-3 mt-auto flex items-center justify-start gap-4 rounded-full border border-(--white) text-(--white) transition-all hover:bg-(--white)/5 cursor-pointer active:scale-[0.95]">
            <MultiAccountIcon className="size-5.5" />
            <span>حساب‌های کابری</span>
          </button>
        </AccountsModal>
        <DangerAlert
          onConfirm={handleLogout}
          title="آیا از خروج خود مطمئن هستید؟"
          desc="در صورت خروج از سایت اطلاعات وارد شده در این صفحه ذخیره نمی‌شود."
          confirmText="خروج از سایت"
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
