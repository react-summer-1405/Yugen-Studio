import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../../layout/MainLayout/MainLayout";
import AuthLayout from "../../layout/auth/AuthLayout";
import CoursePage from "../../pages/lists-page/course/CoursePage";
import Landing from "../../pages/landing/Landing";
import LoginSection from "../../pages/auth/LoginSection/LoginSection";
import RegisterSection from "../../pages/auth/RegisterSection/RegisterSection";
import ForgotPassSection from "../../pages/auth/ForgotPassSection/ForgotPassSection";
import BlogPage from "../../pages/lists-page/blog/BlogPage";
import CourseDetails from "../../pages/details-page/course/CourseDetails";
import BlogDetails from "../../pages/details-page/blog/BlogDetails";
import StudentLayout from "../../layout/student/StudentLayout";
import StudentDashboard from "../../pages/student/dashboard/StudentDashboard";
import MyCoursesPage from "../../pages/student/courses/MyCoursesPage";
import FavoriteCoursesPage from "../../pages/student/favorites/FavoriteCoursesPage";
import FavoriteBlogsPage from "../../pages/student/favorites/FavoriteBlogsPage";
import MyReservationsPage from "../../pages/student/reservations/MyReservationsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Landing /> },
      {
        path: "courses",
        children: [
          { index: true, element: <CoursePage /> },
          { path: ":courseId", element: <CourseDetails /> },
        ],
      },
      {
        path: "blogs",
        children: [
          { index: true, element: <BlogPage /> },
          { path: ":blogId", element: <BlogDetails /> },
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
      {
        path: "favorites", children: [
        {path: 'courses' , element : <FavoriteCoursesPage/>},
        {path: 'blogs' , element : <FavoriteBlogsPage/>}
      ] },
    ],
  },
]);

export default router;
