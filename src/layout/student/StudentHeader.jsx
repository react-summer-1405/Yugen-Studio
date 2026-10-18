import { Link } from "react-router-dom";
import HeaderActions from "../../common/components/header-actions/HeaderActions";
import Pepe from "../../common/svg/peppe.svg?react";
import MobileModeSideNav from "./components/MobileModeSideNav";

const navLinkItems = [
  { text: "صفحه اصلی", path: "/" },
  { text: "گزارش", path: "/report" },
  { text: "ارتباط باما", path: "/contact" },
];

const StudentHeader = () => {
  return (
    <header className="px-6 py-2 text-(--white) grid-cols-2 grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
      <div className="flex items-center gap-3">
        <Pepe className="size-11 shrink-0" />
        <div className="flex flex-col">
          <span className="truncate min-w-0 max-w-45 md:max-w-40 xl:max-w-60">
            امیر حسین پور محمد زاده ی زابلی
          </span>
          <span className="text-sm text-(--white)/70">دانشجو</span>
        </div>
      </div>

      <nav className="h-full hidden md:flex items-center gap-10 whitespace-nowrap">
        {navLinkItems.map(({ text, path }, index) => (
          <Link
            key={index}
            to={path}
            className="transition-colors hover:text-(--main-blue)"
          >
            {text}
          </Link>
        ))}
      </nav>
      
      <div className="justify-self-end flex gap-2">
        <HeaderActions addClass="flex" bellAddClass="bg-(--action-bg)" />
        <MobileModeSideNav/>
      </div>
    </header>
  );
};

export default StudentHeader;
