import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { Suspense } from "react";
import FetchLoading from "@/common/components/FetchLoading";

const MainLayout = () => {
  const { pathname } = useLocation();

  return (
    <>
      <Header />
      <Suspense
        key={pathname}
        fallback={
          <div className="min-h-[70vh] flex items-center justify-center">
            <FetchLoading />
          </div>
        }
      >
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
};

export default MainLayout;
