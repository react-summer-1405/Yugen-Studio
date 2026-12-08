import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import Toaster from "@/components/ui/toast";
import { useInternetConnection } from "@/hook/useInternetConnection";
import { useTranslation } from "react-i18next";
import { Direction } from "radix-ui";

const App = () => {
  useInternetConnection();

  const { i18n } = useTranslation();
  const dir = i18n.dir();

  return (
    <Direction.Provider dir={dir}>
      <RouterProvider router={router} />
      <Toaster position={dir === "rtl" ? "top-right" : "top-left"} dir={dir} />
    </Direction.Provider>
  );
};

export default App;
