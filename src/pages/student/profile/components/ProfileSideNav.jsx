import { useRef } from "react";
import { NavLink } from "react-router-dom";
import ArrowLeft from "../../../../common/svg/arrowLeft.svg?react";
import { useTranslation } from "react-i18next";

const profileTabs = [
  { text: "profile.account", path: "account" },
  { text: "profile.photos", path: "photos" },
  { text: "profile.location", path: "location" },
  { text: "profile.links", path: "links" },
];

const ProfileSideNav = () => {
  const tabsRef = useRef(null);
  const { t, i18n } = useTranslation("student");

  const isPersian = i18n.dir() === "rtl";

  return (
    <div className="flex flex-row xl:flex-col items-center xl:items-stretch min-w-0 xl:w-55 xl:shrink-0 gap-2">
      <button
        type="button"
        onClick={() =>
          tabsRef.current?.scrollBy({ left: isPersian ? 200 : -200, behavior: "smooth" })
        }
        className="size-9 shrink-0 cursor-pointer flex items-center justify-center rounded-full border border-(--gray-400) bg-(--filter-inputs) text-(--main-blue) transition-all hover:bg-(--main-blue) hover:text-(--white) active:scale-95 sm:hidden"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
      </button>

      <nav
        ref={tabsRef}
        className="min-w-0 flex-1 overflow-x-auto xl:pb-3 flex gap-2 xl:flex-col xl:overflow-visible xl:border-e xl:pe-4 xl:border-(--gray-400) profile-tabs-scroll scroll-smooth snap-x snap-mandatory"
      >
        {profileTabs.map(({ text, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `shrink-0 rounded-full px-4 py-3 text-base font-semibold transition-colors whitespace-nowrap snap-start ${
                isActive
                  ? "bg-(--filter-inputs) text-(--main-blue)"
                  : "text-(--text-secondary) hover:text-(--main-blue)"
              }`
            }
          >
            {t(text)}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={() =>
          tabsRef.current?.scrollBy({ left: isPersian ? -200 : 200, behavior: "smooth" })
        }
        className="size-9 shrink-0 cursor-pointer flex items-center justify-center rounded-full border border-(--gray-400) bg-(--filter-inputs) text-(--main-blue) transition-all hover:bg-(--main-blue) hover:text-(--white) active:scale-95 sm:hidden"
      >
        <ArrowLeft className="size-4 ltr:rotate-180" />
      </button>
    </div>
  );
};
export default ProfileSideNav;
