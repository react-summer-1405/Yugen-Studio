import { Link } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import PencilEditIcon from "../svg/pencilEdit.svg?react";

const ProfileCompletionCard = ({ percentage }) => {
  const ringColor =
    percentage < 50
      ? "var(--profile-progress-fill1)"
      : percentage < 90
      ? "var(--profile-progress-fill2)"
      : "var(--profile-progress-fill3)";
  return (
    <section className="h-full flex flex-col justify-between gap-6 rounded-2xl text-sm max-h-100">
      <div className="flex justify-between gap-3">
        <h2 className="bold text-base">وضعیت اطلاعات حساب کاربری</h2>

        <Link
          to="/student/profile"
          className="shrink-0 text-(--main-blue) transition-all hover:opacity-70 hover:scale-[1.1]"
        >
          <PencilEditIcon className="size-6 text-(--main-blue)" />
        </Link>
      </div>

      <div className="mx-auto w-36 sm:w-44 xl:w-36 2xl:w-44 aspect-square relative">
        <CircularProgressbar
          value={percentage}
          strokeWidth={8}
          styles={buildStyles({
            pathColor: ringColor,
            trailColor: "var(--profile-progress-track)",
            strokeLinecap: "round",
            pathTransitionDuration: 0.7,
          })}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-semibold">{percentage}٪</span>
        </div>
      </div>

      <p className="text-center sm:text-base bold">
        {percentage == 100
          ? "اطلاعات حساب کاربری شما کامل است"
          : percentage > 90
          ? "اطلاعات ضروری حساب شما تکمیل شده است"
          : "اطلاعات حساب کاربری شما کامل نیست"}
      </p>
    </section>
  );
};

export default ProfileCompletionCard;
