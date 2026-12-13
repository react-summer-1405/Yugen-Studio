import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import ProfileSideNav from "./components/ProfileSideNav";
import { Suspense } from "react";
import FetchLoading from "@/common/components/FetchLoading";

const ProfileLayout = () => {
  const { t } = useTranslation("student");
  return (
    <div className="min-w-0 flex-1 flex flex-col gap-6">
      <h1 className="bold text-xl">{t("sidebar.profile")}</h1>

      <div className="flex min-w-0 flex-1 flex-col gap-5 xl:flex-row xl:gap-6">
        <ProfileSideNav />

        <div className="min-w-0 flex-1 ">
          <Suspense
            fallback={
              <div className="min-h-60 flex items-center justify-center">
                <FetchLoading />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;
