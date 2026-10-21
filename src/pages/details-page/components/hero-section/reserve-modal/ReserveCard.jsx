import RatingStar from '../../../svg/star.svg?react'

const ReserveCard = ({ reserveInfo }) => {
  const {
    title,
    teacherName,
    currentRate,
    cost,
    imageAddress,
    courseStatusName,
    courseLevelName,
  } = reserveInfo;

  return (
    <div
      dir="rtl"
      className="mx-auto my-auto flex w-full max-w-75 flex-col gap-3"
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
          <span className="rounded-full bg-[#FF595E] px-3 py-1 text-xs text-white">
            {courseStatusName}
          </span>
          <span className="rounded-full bg-(--main-blue) px-3 py-1 text-xs text-white">
            {courseLevelName}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-(--text-primary)">{title}</h3>

      <div className="flex items-center justify-between gap-3 text-sm">
        <div className="flex flex-col gap-1">
          <span className="text-(--text-secondary)">{teacherName}</span>

          <span className="flex flex-row-reverse mb-1">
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

        <span className="font-bold whitespace-nowrap text-(--text-primary)">
          {cost.toLocaleString("fa-IR")} تومان
        </span>
      </div>
    </div>
  );
};

export default ReserveCard;
