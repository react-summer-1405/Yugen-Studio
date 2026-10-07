import { Navigate, createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Landing from "../pages/landing/Landing";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children:[
      {index: true , element: <Navigate to={'/home'} replace/>} ,
      {path: '/home' , element:<Landing/>}
    ]
  },
]);

export default router;
