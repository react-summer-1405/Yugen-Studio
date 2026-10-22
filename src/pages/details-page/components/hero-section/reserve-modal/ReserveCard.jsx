import RatingStar from "../../../svg/star.svg?react";

const ReserveCard = ({ reserveInfo }) => {
  const {
    title,
    teacherName,
    currentRate,
    cost,
    // imageAddress,
    courseStatusName,
    courseLevelName,
  } = reserveInfo;

  return (
    <article
      dir="rtl"
      className="mx-auto my-auto flex w-75 flex-col gap-3 reserve-card "
    >
      <div className="relative aspect-[1.1/1] w-full overflow-hidden rounded-3xl bg-(--service-bg)">
        <img
          src={
            // imageAddress ||
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10"
          }
          alt="card photo"
          className="h-full w-full object-cover"
        />

        <div className="absolute top-3 right-3 flex items-center gap-1">
          <span className="rounded-full bg-(--badge-red) px-3 py-1 text-sm text-white">
            {courseStatusName}
          </span>
          <span className="rounded-full bg-(--badge-blue) px-3 py-1 text-sm text-white">
            {courseLevelName}
          </span>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-(--text-primary)">{title}</h3>

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-(--text-secondary)  text-sm">
            {teacherName}
          </span>

          <span className="items-center flex flex-row-reverse mb-1">
            <span className="mr-1.5 text-sm translate-y-0.75">( {currentRate} )</span>
            {[...Array(5)].map((_, index) => (
              <RatingStar
                key={index}
                className={
                  index < currentRate ? "text-yellow-300" : "text-(--gray-400)"
                }
              />
            ))}
          </span>
        </div>

        <span className="flex items-end gap-1 text-lg bold text-(--text-primary)">
          {cost.toLocaleString("fa-IR")}
          <span className="font-normal text-base ">تومان</span>
        </span>
      </div>
    </article>
  );
};

export default ReserveCard;
