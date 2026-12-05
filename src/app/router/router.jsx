import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../../layout/MainLayout/MainLayout";
import AuthLayout from "../../layout/auth/AuthLayout";
import CoursePage from "../../pages/lists-page/course/CoursePage";
import Landing from "../../pages/landing/Landing";
import LoginSection from "../../pages/auth/LoginSection/LoginSection";
import RegisterSection from "../../pages/auth/RegisterSection/RegisterSection";
import BlogPage from "../../pages/lists-page/blog/BlogPage";
import StudentLayout from "../../layout/student/StudentLayout";
import StudentDashboard from "../../pages/student/dashboard/StudentDashboard";
import CourseDetailsPage from "../../pages/details-page/course/CourseDetailsPage";
import MyCoursesPage from "../../pages/student/courses/MyCoursesPage";
import FavoriteCoursesPage from "../../pages/student/favorites/FavoriteCoursesPage";
import FavoriteBlogsPage from "../../pages/student/favorites/FavoriteBlogsPage";
import MyReservationsPage from "../../pages/student/reservations/MyReservationsPage";
import ProfileLayout from "../../pages/student/profile/ProfileLayout";
import AccountInfo from "../../pages/student/profile/sections/account-info/AccountInfo";
import ProfilePhotos from "../../pages/student/profile/sections/profile-photos/ProfilePhotos";
import ProfileLocation from "../../pages/student/profile/sections/profile-location/ProfileLocation";
import ProfileLinks from "../../pages/student/profile/sections/profile-links/ProfileLinks";
import NotFoundPage from "../../pages/not-found-page/NotFoundPage";
import BlogsDetailsPage from "../../pages/details-page/blog/BlogDetailsPage";
import ForgotPassSection from "../../pages/auth/ForgotPassSection/ForgotPassSection";
import AboutUs from "../../pages/about-page/AboutUs";
import TeachersPage from "@/pages/teachers-page/TeachersPage";
import TeacherDetailsPage from "@/pages/details-page/teacher/TeacherDetailsPage";
import PaymentResult from "@/pages/student/payment/PaymentResult";
import UserPayment from "../../pages/student/my-payments/UserPayment";
import CourseComparisonPage from "../../pages/course-comparison/CourseComparisonPage";
import TicketsPage from "../../pages/student/tickets/TicketsPage";
import CreateTicketPage from "../../pages/student/tickets/CreateTicketPage";
import TicketChatPage from "../../pages/student/tickets/TicketChatPage";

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
