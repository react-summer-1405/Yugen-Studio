import DashboardCourses from "./components/DashboardCourses";
import DashboardHeader from "./components/DashboardHeader";
import ProfileCompletionCard from "./components/ProfileCompletionCard";
import DashboardReservations from "./components/DashboardReservations";
import MyComments from "./components/dashboard-comments/MyComments";
import { useUserDetails } from "../../../hook/useUserDetails";

const StudentDashboard = () => {
  const { data, isLoading } = useUserDetails();

  return (
    <div className="flex flex-col flex-1 gap-4">
      <DashboardHeader
        firstName={data?.fName}
        bio={data?.userAbout}
        isLoading={isLoading}
      />

      <div className="grid flex-1 grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-9">
          <DashboardCourses
            percentage={data?.profileCompletionPercentage ?? 0}
          />
        </div>

        <div className="min-h-52 rounded-2xl bg-(--student-card-bg) p-7 xl:col-span-3">
          <ProfileCompletionCard
            percentage={data?.profileCompletionPercentage ?? 0}
          />
        </div>
      </div>

      <div className="grid flex-2 grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <DashboardReservations
            percentage={data?.profileCompletionPercentage ?? 0}
          />
        </div>

        <div className="min-h-80 rounded-2xl bg-(--student-card-bg) p-4 xl:col-span-5">
          <MyComments />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
