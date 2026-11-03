import { Link } from "react-router-dom";
import HeaderActions from "../../common/components/header-actions/HeaderActions";
import MobileModeSideNav from "./components/MobileModeSideNav";
import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../../core/services/user/user.service";
import { useTranslation } from "react-i18next";
import { Avatar } from "radix-ui";

const StudentHeader = () => {
  const { t, i18n } = useTranslation("student");
  const navLinkItems = [
    { text: t("header.home"), path: "/" },
    { text: t("header.report"), path: "/report" },
    { text: t("header.contact"), path: "/contact" },
  ];
  // const handleChangeLanguage = () => {
  //   const newLanguage = i18n.language === "fa" ? "en" : "fa";

  //   i18n.changeLanguage(newLanguage);
  // };

  const { data, isLoading } = useQuery({
    queryKey: ["user", "details"],
    queryFn: () => getUserDetails(),
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 15,
  });

  return (
    <header className="px-6 py-2 text-(--white) grid-cols-2 grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-full bg-(--action-bg) overflow-hidden">
          <Avatar.Root className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--service-bg)">
            <Avatar.Image
              src={data?.currentPictureAddress}
              className="size-full object-cover"
            />
            <Avatar.Fallback
              delayMs={150}
              className="flex size-full items-center justify-center bg-(--main-blue)/10 text-md font-bold text-(--main-blue)"
            >
              {`${data?.fName?.[0] ?? ""}${data?.lName?.[0] ?? ""}`.toUpperCase() ||
                "؟"}
            </Avatar.Fallback>
          </Avatar.Root>
          {/* <img
            src={
              data?.currentPictureAddress ||
              "http://fe-api.hexorix.net/files/formFile-1786226394728.jpg"
            }
            alt="profile"
            className="w-full h-full object-cover"
          /> */}
        </div>
        <div className="flex flex-col">
          <span className="truncate max-w-40 xl:max-w-60">
            {isLoading && (
              <div className="w-35 md:w-40 h-5 rounded-md bg-(--action-bg) brightness-120 animate-pulse" />
            )}
            {!isLoading && `${data?.fName || ""} ${data?.lName || ""}`}
          </span>
          <span className="text-sm text-(--white)/70">{t("header.role")}</span>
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
        {/* <button
          type="button"
          onClick={handleChangeLanguage}
          className="cursor-pointer bg-(--action-bg) px-4 py-2 rounded-xl"
        >
          {i18n.language === "fa" ? "EN" : "FA"}
        </button> */}
        <HeaderActions addClass="flex" bellAddClass="bg-(--action-bg)" />
        <MobileModeSideNav />
      </div>
    </header>
  );
};

export default StudentHeader;
