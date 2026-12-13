import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { Suspense } from "react";
import FetchLoading from "@/common/components/FetchLoading";
import AIChatWidget from "@/common/components/ai-components/ai-chat/AIChatWidget";
import CookieConsent from "@/common/components/CookieConsent";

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

      <CookieConsent />
      <AIChatWidget />
    </>
  );
};

export default MainLayout;
