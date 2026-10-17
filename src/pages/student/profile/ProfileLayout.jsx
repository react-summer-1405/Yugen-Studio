import { useRef } from "react";
import { Outlet } from "react-router-dom";
import ProfileSideNav from "./components/ProfileSideNav";

const ProfileLayout = () => {
  return (
    <div className="min-w-0 flex-1 flex flex-col gap-6">
      <h1 className="bold text-xl">پروفایل من</h1>

      <div className="flex min-w-0 flex-1 flex-col gap-5 xl:flex-row xl:gap-0">
        <ProfileSideNav />

        <div className="min-w-0 flex-1 xl:pr-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;
