import { useState } from "react";
import HeaderNav from "./components/HeaderNav";
import HeaderActions from "../../common/components/header-actions/HeaderActions";
import ActionBtn from "../../common/components/ActionBtn";
import MobileMenu from "./components/MobileMenu ";
import MainLogo from "../../common/components/MainLogo";
import MenuIcon from "./svg/menu.svg?react";
import Peppe from "../../common/svg/peppe.svg?react";
import BottomArrow from "../../common/svg/bottomArrow.svg?react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import HeaderProgressBar from "./components/HeaderProgressBar";

const Header = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const navigateToPath = useNavigate();
  const { t, i18n } = useTranslation();

  const handleChangeLanguage = () => {
    const newLanguage = i18n.language === "fa" ? "en" : "fa";

    i18n.changeLanguage(newLanguage);
  };

  const isLoggedIn = useSelector((state) => !!state.auth.token);

  const navItems = [
    { title: t("nav.home"), path: "/" },
    { title: t("nav.courses"), path: "/courses" },
    { title: t("nav.blogs"), path: "/blogs" },
    { title: t("nav.about"), path: "/about" },
  ];
  return (
    <header className="sticky top-0 z-200 w-full bg-(--page-bg)">
      <HeaderProgressBar />
      <div className="flex items-center gap-1 justify-end md:justify-between h-18 w-full px-7">
        <MainLogo addClass={"ml-auto md:m-0"} addClassText="hidden lg:block" />

        <div
          onClick={() => navigateToPath("/auth")}
          className="flex md:hidden items-center gap-2 border border-(--gray-400) rounded-full pr-5 cursor-pointer"
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <BottomArrow />
          </div>
          <ActionBtn>
            <Peppe />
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
            "bg-(--action-bg) md:hidden flex items-center justify-center"
          }
        >
          <MenuIcon />
        </ActionBtn>

        <MobileMenu
          navItems={[...navItems, { title: t("nav.contact"), path: "/about" }]}
          isOpen={menuIsOpen}
          closeMenu={() => {
            setMenuIsOpen(false);
          }}
        />

        <div className="flex gap-2">
          <button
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
