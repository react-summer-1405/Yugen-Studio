import DashboardCourses from "./components/DashboardCourses";
import DashboardHeader from "./components/DashboardHeader";
import ProfileCompletionCard from "./components/ProfileCompletionCard";
import DashboardReservations from './components/DashboardReservations'

const StudentDashboard = () => {
  return (
    <div className="flex flex-col flex-1 gap-4">
      <DashboardHeader
        firstName="پارسا"
        bio={
          "سلام ، من پارسام \n اینم بیو پروفایلمه واقعا نمیدونم چی بنویسم خودتون بیایید منو بشناسید حال ندارم بخدا خستم"
        }
      />

      <div className="grid flex-1 grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-9">
          <DashboardCourses />
        </div>

        <div className="min-h-52 rounded-2xl bg-(--student-card-bg) p-7 xl:col-span-3">
          <ProfileCompletionCard />
        </div>
      </div>

      <div className="grid flex-2 grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <DashboardReservations />
        </div>

        <div className="min-h-80 rounded-2xl bg-(--student-card-bg) p-4 xl:col-span-5">
          <h2>نظرات من</h2>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
