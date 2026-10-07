import { Link } from "react-router-dom";
import Container from "../Container";
import MainLogo from "../../common/components/MainLogo";
import SocialGroupLinks from "../../common/components/SocialGroupLinks";

const footerLinks = [
  { title: "خانه", path: "/home" },
  { title: "دوره ها", path: "/courses" },
  { title: "بلاگ ها", path: "/blogs" },
  { title: "اساتید", path: "/teachers" },
  { title: "درباره ما", path: "/about" },
  { title: "ارتباط با ما", path: "/contact" },
  { title: "خدمات ما", path: "/services" },
];

const Footer = () => {
  return (
    <footer className="border-t border-(--gray-400) w-[97%] mx-auto py-8 mt-20 px-8
    flex flex-col items-center justify-between gap-8 md:flex-row">
          <MainLogo addClass="w-60!" />

          <nav className="flex flex-wrap items-center justify-center gap-8">
            {footerLinks.map(({path , title} , index) => (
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
            linkCLass="transition-all hover:bg-(--gray-400)"
            iconClass="size-5 transition-all text-(--text-primery) hover:text-(--social-btn)"
          />
    </footer>
  );
};

export default Footer;