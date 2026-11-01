import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import Toaster from "@/components/ui/toast";

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </>
  );
};

export default App;
