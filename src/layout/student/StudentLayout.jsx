import { Outlet } from "react-router-dom";
import StudentHeader from "./StudentHeader";
import StudentSidebar from "./StudentSidebar";

const StudentLayout = () => {
  return (
    <div className="h-screen flex overflow-y-auto bg-(--student-shell-bg)">
      <aside className="w-60 hidden lg:block">
        <StudentSidebar/>
      </aside>

      <div className="flex flex-1 flex-col">
        <StudentHeader />

        <main className="mx-4 mb-4 p-5 box-border flex-1 rounded-3xl bg-(--page-bg)">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
