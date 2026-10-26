import { Link } from "react-router-dom";
import MainLogo from "../../common/components/MainLogo";
import SocialGroupLinks from "../../common/components/SocialGroupLinks";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation("common");

  const footerLinks = [
    { title: t("footer.home"), path: "/" },
    { title: t("footer.courses"), path: "/courses" },
    { title: t("footer.blogs"), path: "/blogs" },
    { title: t("footer.teachers"), path: "/teachers" },
    { title: t("footer.about"), path: "/about" },
    { title: t("footer.contact"), path: "/contact" },
    { title: t("footer.services"), path: "/services" },
  ];

  return (
    <footer
      className="border-t border-(--gray-400) w-[97%] mx-auto py-8 mt-10 px-8
    flex flex-col items-center justify-between gap-8 md:flex-row"
    >
      <MainLogo addClass="w-60!" />

      <nav className="flex flex-wrap items-center justify-center gap-8">
        {footerLinks.map(({ path, title }, index) => (
          <Link
            key={index}
            to={path}
            className="text-lg text-(--text-primary) transition-all hover:text-(--text-primary)/80"
          >
            {title}
          </Link>
        ))}
      </nav>

      <SocialGroupLinks
        ulClass="w-60"
        linkCLass="transition-all hover:bg-(--gray-400) group"
        iconClass="size-5 transition-all text-(--social-btn) group-hover:text-(--social-btn)"
      />
    </footer>
  );
};

export default Footer;
