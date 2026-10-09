import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../../layout/MainLayout/MainLayout";
import AuthLayout from "../../layout/auth/AuthLayout";
import LoginSection from "../../pages/auth/LoginSection/LoginSection";
import Landing from "../../pages/landing/Landing";
import RegisterSection from "../../pages/auth/RegisterSection/RegisterSection";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to={"/home"} replace /> },
      { path: "/home", element: <Landing /> },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to={"login"} replace /> },
      { path: "login", element: <LoginSection /> },
      { path: "register", element: <RegisterSection /> },
    ],
  },
]);

export default router;
