import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import Toaster from "@/components/ui/toast";
import { useInternetConnection } from "@/hook/useInternetConnection";

const App = () => {
  useInternetConnection();

  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </>
  );
};

export default App;
