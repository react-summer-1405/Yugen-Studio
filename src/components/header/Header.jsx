import { useState, useMemo, useEffect, useRef } from "react";
import HeaderNav from "./components/HeaderNav";
import HeaderActions from "../../common/components/header-actions/HeaderActions";
import ActionBtn from "../../common/components/ActionBtn";
import MobileMenu from "./components/MobileMenu ";
import MainLogo from "../../common/components/MainLogo";
import MenuIcon from "./svg/menu.svg?react";
import BottomArrow from "../../common/svg/bottomArrow.svg?react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import HeaderProgressBar from "./components/HeaderProgressBar";
import { useUserDetails } from "@/hook/useUserDetails";
import { Avatar } from "radix-ui";
import { CircleHelp } from "lucide-react";
import { useJoyride } from "react-joyride";
import TourTooltip from "@/common/components/tour/TourTooltip";
import Cookies from "js-cookie";

const Header = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const autoTourStartedRef = useRef(false);
  const navigateToPath = useNavigate();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const handleChangeLanguage = () => {
    const newLanguage = i18n.language === "fa" ? "en" : "fa";

    i18n.changeLanguage(newLanguage);
  };

  const isLoggedIn = useSelector((state) => !!state.auth.token);
  const { data: user } = useUserDetails();

  const navItems = [
    { title: t("nav.home"), path: "/" },
    { title: t("nav.courses"), path: "/courses" },
    { title: t("nav.blogs"), path: "/blogs" },
    { title: t("nav.about"), path: "/about-us" },
  ];

  const tourSteps = useMemo(
    () => [
      {
        target: '[data-tour="main-header"]',
        title: isRTL ? "به آکادمی بحر خوش اومدی!" : "Welcome to Bahr Academy!",
        content: isRTL
          ? "از این بخش می‌تونی به صفحات مختلف سایت دسترسی داشته باشی."
          : "You can access different pages of the website from here.",
        placement: "bottom",
      },
      {
        target: '[data-tour="language"]',
        title: isRTL ? "تغییر زبان" : "Language",
        content: isRTL
          ? "زبان سایت رو بین فارسی و انگلیسی تغییر بده."
          : "Switch between Persian and English.",
        placement: "bottom",
      },
      {
        target: '[data-tour="ai-chat"]',
        title: isRTL ? "دستیار هوش مصنوعی" : "AI Assistant",
        content: isRTL
          ? "سؤالاتت رو از دستیار هوشمند آکادمی بپرس."
          : "Ask your questions using the academy's AI assistant.",
        placement: "top",
      },
    ],
    [isRTL],
  );

  const { controls, Tour, on } = useJoyride({
    continuous: true,
    steps: tourSteps,
    tooltipComponent: TourTooltip,

    options: {
      primaryColor: "var(--main-blue)",
      overlayColor: "rgba(0, 0, 0, 0.6)",
      spotlightPadding: 8,
      spotlightRadius: 16,
      zIndex: 10000,
      skipBeacon: true,
      buttons: ["back", "close", "primary"],
      closeButtonAction: "skip",
      overlayClickAction: false,
      dismissKeyAction: false,
      scrollDuration: 300,
    },
  });

  useEffect(() => {
    return on("tour:end", () => {
      if (Cookies.get("cookieConsent") !== "all") return;

      Cookies.set("mainTourSeen", "true", {
        expires: 180,
        sameSite: "lax",
        secure: window.location.protocol === "https:",
        path: "/",
      });
    });
  }, [on]);

  useEffect(() => {
    const startAutoTour = () => {
      const hasConsent = Cookies.get("cookieConsent") === "all";
      const hasSeenTour = Cookies.get("mainTourSeen") === "true";

      if (hasConsent && !hasSeenTour && !autoTourStartedRef.current) {
        autoTourStartedRef.current = true;
        controls.start();
      }
    };
    startAutoTour();

    window.addEventListener("cookie-consent-updated", startAutoTour);
    return () => {
      window.removeEventListener("cookie-consent-updated", startAutoTour);
    };
  }, [controls]);

  return (
    <header
      data-tour="main-header"
      className="sticky top-0 z-200 w-full bg-(--page-bg)"
    >
      {Tour}
      <HeaderProgressBar />
      <div className="flex items-center gap-1 justify-end md:justify-between h-18 w-full px-7">
        <MainLogo addClass={"me-auto md:m-0"} addClassText="hidden lg:block" />
        <div
          onClick={() => navigateToPath(isLoggedIn ? "/student" : "/auth")}
          className="flex md:hidden items-center gap-3 border border-(--gray-400) rounded-full ps-4 py-0.75 cursor-pointer"
        >
          <div className="flex items-center justify-center">
            <BottomArrow className="shrink-0" />
          </div>
          <ActionBtn>
            <div className="size-10 rounded-full bg-(--action-bg) overflow-hidden">
              <Avatar.Root className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--service-bg)">
                <Avatar.Image
                  src={user?.currentPictureAddress}
                  className="size-full object-cover"
                />
                <Avatar.Fallback
                  delayMs={150}
                  className="flex size-full items-center justify-center bg-(--main-blue)/10 text-md font-bold text-(--main-blue)"
                >
                  {`${user?.fName?.[0] ?? ""}${user?.lName?.[0] ?? ""}`.toUpperCase() ||
                    "?"}
                </Avatar.Fallback>
              </Avatar.Root>
            </div>
          </ActionBtn>
        </div>
        <div className="hidden md:flex gap-5 absolute left-1/2 -translate-x-1/2">
          <HeaderNav
            navItems={[
              ...navItems,
              {
                title: isLoggedIn ? t("nav.panel") : t("nav.login"),
                path: isLoggedIn ? "/student" : "/auth",
              },
            ]}
          />
        </div>
        <ActionBtn
          onClick={() => {
            setMenuIsOpen((prev) => !prev);
          }}
          addClass={
            "bg-(--action-bg) md:hidden flex items-center justify-center size-14"
          }
        >
          <MenuIcon />
        </ActionBtn>

        <MobileMenu
          navItems={navItems}
          isOpen={menuIsOpen}
          closeMenu={() => {
            setMenuIsOpen(false);
          }}
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => controls.start()}
            title="راهنمای سایت"
            className="size-12 rounded-full border border-(--gray-400) flex items-center justify-center cursor-pointer transition-all hover:bg-(--gray-400)/20 active:scale-95"
          >
            <CircleHelp className="size-5" />
          </button>
          <button
            data-tour="language"
            type="button"
            onClick={handleChangeLanguage}
            className="cursor-pointer rounded-xl border border-(--gray-400) px-4 py-2 text-(--text-primary)"
          >
            {i18n.language === "fa" ? "EN" : "FA"}
          </button>
          <HeaderActions />
        </div>
        <div className="pointer-events-none absolute top-full inset-x-0 h-5 bg-linear-to-b from-(--page-bg) to-transparent" />
      </div>
    </header>
  );
};

export default Header;
