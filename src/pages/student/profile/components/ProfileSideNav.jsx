import { useRef } from "react";
import { NavLink } from "react-router-dom";
import ArrowLeft from "../../../../common/svg/arrowLeft.svg?react";

const profileTabs = [
  { text: "اطلاعات حساب کاربری", path: "account"},
  { text: "عکس ها", path: "photos" },
  { text: "محل سکونت", path: "location" },
  { text: "لینک ها", path: "links" },
];

const ProfileSideNav = () => {
  const tabsRef = useRef(null);
  console.log(tabsRef);

  return (
    <div className="flex flex-row xl:flex-col items-center xl:items-stretch min-w-0 xl:w-55 xl:shrink-0 gap-2">
      <button
        type="button"
        onClick={() =>
          tabsRef.current?.scrollBy({ left: 200, behavior: "smooth" })
        }
        className="size-9 shrink-0 cursor-pointer flex items-center justify-center rounded-full border border-(--gray-400) bg-(--filter-inputs) text-(--main-blue) transition-all hover:bg-(--main-blue) hover:text-(--white) active:scale-95 sm:hidden"
      >
        <ArrowLeft className="size-4 rotate-180" />
      </button>

      <nav
        ref={tabsRef}
        className="min-w-0 flex-1 overflow-x-auto xl:pb-3 xl:pl-4 flex gap-2 xl:flex-col xl:overflow-visible xl:border-l xl:border-(--gray-400) profile-tabs-scroll scroll-smooth snap-x snap-mandatory"
      >
        {profileTabs.map(({ text, path, end }) => (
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
            {text}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={() =>
          tabsRef.current?.scrollBy({ left: -200, behavior: "smooth" })
        }
        className="size-9 shrink-0 cursor-pointer flex items-center justify-center rounded-full border border-(--gray-400) bg-(--filter-inputs) text-(--main-blue) transition-all hover:bg-(--main-blue) hover:text-(--white) active:scale-95 sm:hidden"
      >
        <ArrowLeft className="size-4" />
      </button>
    </div>
  );
};
export default ProfileSideNav;
