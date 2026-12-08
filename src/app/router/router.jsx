import { createBrowserRouter, Navigate } from "react-router-dom";
import { lazy } from "react";

import MainLayout from "../../layout/MainLayout/MainLayout";
import AuthLayout from "../../layout/auth/AuthLayout";
import StudentLayout from "../../layout/student/StudentLayout";
import CourseComparisonPage from "../../pages/course-comparison/CourseComparisonPage";
import TicketsPage from "../../pages/student/tickets/TicketsPage";
import CreateTicketPage from "../../pages/student/tickets/CreateTicketPage";
import TicketChatPage from "../../pages/student/tickets/TicketChatPage";
import UserPayment from "../../pages/student/my-payments/UserPayment";

const CoursePage = lazy(
  () => import("../../pages/lists-page/course/CoursePage"),
);

const Landing = lazy(() => import("../../pages/landing/Landing"));

const LoginSection = lazy(
  () => import("../../pages/auth/LoginSection/LoginSection"),
);

const RegisterSection = lazy(
  () => import("../../pages/auth/RegisterSection/RegisterSection"),
);

const BlogPage = lazy(() => import("../../pages/lists-page/blog/BlogPage"));

const StudentDashboard = lazy(
  () => import("../../pages/student/dashboard/StudentDashboard"),
);

const CourseDetailsPage = lazy(
  () => import("../../pages/details-page/course/CourseDetailsPage"),
);

const MyCoursesPage = lazy(
  () => import("../../pages/student/courses/MyCoursesPage"),
);

const FavoriteCoursesPage = lazy(
  () => import("../../pages/student/favorites/FavoriteCoursesPage"),
);

const FavoriteBlogsPage = lazy(
  () => import("../../pages/student/favorites/FavoriteBlogsPage"),
);

const MyReservationsPage = lazy(
  () => import("../../pages/student/reservations/MyReservationsPage"),
);

const ProfileLayout = lazy(
  () => import("../../pages/student/profile/ProfileLayout"),
);

const AccountInfo = lazy(
  () => import("../../pages/student/profile/sections/account-info/AccountInfo"),
);

const ProfilePhotos = lazy(
  () =>
    import("../../pages/student/profile/sections/profile-photos/ProfilePhotos"),
);

const ProfileLocation = lazy(
  () =>
    import("../../pages/student/profile/sections/profile-location/ProfileLocation"),
);

const ProfileLinks = lazy(
  () =>
    import("../../pages/student/profile/sections/profile-links/ProfileLinks"),
);

const NotFoundPage = lazy(
  () => import("../../pages/not-found-page/NotFoundPage"),
);

const BlogsDetailsPage = lazy(
  () => import("../../pages/details-page/blog/BlogDetailsPage"),
);

const ForgotPassSection = lazy(
  () => import("../../pages/auth/ForgotPassSection/ForgotPassSection"),
);

const AboutUs = lazy(() => import("../../pages/about-page/AboutUs"));

const TeachersPage = lazy(() => import("@/pages/teachers-page/TeachersPage"));

const TeacherDetailsPage = lazy(
  () => import("@/pages/details-page/teacher/TeacherDetailsPage"),
);

const SecuritySettings = lazy(
  () => import("@/pages/student/security/SecuritySettings"),
);

const PaymentResult = lazy(
  () => import("@/pages/student/payment/PaymentResult"),
);

const StudentSchedulePage = lazy(
  () => import("@/pages/student/schedule/StudentSchedulePage"),
);

const StudentHomeworkPage = lazy(
  () => import("@/pages/student/homework/StudentHomeworkPage"),
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: "*", element: <NotFoundPage /> },
      {
        path: "courses",
        children: [
          { index: true, element: <CoursePage /> },
          { path: "details/:CourseId", element: <CourseDetailsPage /> },
          { path: "/courses/compare", element: <CourseComparisonPage /> },
        ],
      },
      {
        path: "blogs",
        children: [
          { index: true, element: <BlogPage /> },
          { path: "details/:BlogId", element: <BlogsDetailsPage /> },
        ],
      },
      {
        path: "about",
        element: <AboutUs />,
      },
      {
        path: "teachers",
        children: [
          { index: true, element: <TeachersPage /> },
          { path: "details/:TeacherId", element: <TeacherDetailsPage /> },
        ],
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to="login" replace /> },
      { path: "login", element: <LoginSection /> },
      { path: "register", element: <RegisterSection /> },
      { path: "forgot-password", element: <ForgotPassSection /> },
      { path: "reset-password/:VerifyId", element: <ForgotPassSection /> },
    ],
  },
  {
    path: "/student",
    element: <StudentLayout />,
    children: [
      { index: true, element: <Navigate to={"dashboard"} replace /> },
      { path: "dashboard", element: <StudentDashboard /> },
      { path: "my-courses", element: <MyCoursesPage /> },
      { path: "schedule", element: <StudentSchedulePage /> },
      { path: "homework", element: <StudentHomeworkPage /> },
      { path: "reservations", element: <MyReservationsPage /> },
      { path: "payment/callback/:reserveId", element: <PaymentResult /> },
      { path: "payments", element: <UserPayment /> },
      {
        path: "tickets",
        children: [
          { index: true, element: <TicketsPage /> },
          { path: "create", element: <CreateTicketPage /> },
          { path: "chat/:id", element: <TicketChatPage /> },
        ],
      },
      {
        path: "favorites",
        children: [
          { path: "courses", element: <FavoriteCoursesPage /> },
          { path: "blogs", element: <FavoriteBlogsPage /> },
        ],
      },
      { path: "security", element: <SecuritySettings /> },
      {
        path: "profile",
        element: <ProfileLayout />,
        children: [
          { index: true, element: <Navigate to={"account"} replace /> },
          { path: "account", element: <AccountInfo /> },
          { path: "photos", element: <ProfilePhotos /> },
          { path: "location", element: <ProfileLocation /> },
          { path: "links", element: <ProfileLinks /> },
        ],
      },
    ],
  },
]);

export default router;
