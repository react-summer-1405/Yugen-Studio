import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../../layout/MainLayout/MainLayout";
import AuthLayout from "../../layout/auth/AuthLayout";
import CoursePage from "../../pages/lists-page/course/CoursePage";
import Landing from "../../pages/landing/Landing";
import LoginSection from "../../pages/auth/LoginSection/LoginSection";
import RegisterSection from "../../pages/auth/RegisterSection/RegisterSection";
import ForgotPassSection from "../../pages/auth/ForgotPassSection/ForgotPassSection";
import BlogPage from "../../pages/lists-page/blog/BlogPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: "courses", element: <CoursePage /> },
      { path: "blogs", element: <BlogPage /> },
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
]);

export default router;
