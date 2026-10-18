import HeroActions from "./HeroActions";
import CourseImage from "./CourseImage";
import CourseInfoTable from "./CourseInfoTable";
import HeroTitle from "./HeroTitle";
import RatingPriceSection from "./RatingPriceSection";

const badgeColors = {
  red: "bg-[#ff595e]",
  blue: "bg-(--main-blue)",
  pink: "bg-[#ed35d6]",
};

const DetailsHero = ({
  title,
  courseInfoTableDetails,
  currentRate,
  ratingCount,
  cost,
  userIsLiked,
  userIsDissLike,
  imageAddress,
}) => {
  return (
    <section
      dir="rtl"
      className="flex flex-col-reverse md:flex-col lg:flex-row gap-6"
    >
      <CourseImage imageAddress={imageAddress} />
      <div className="py-5 flex flex-1 flex-col justify-between gap-5">
        <HeroTitle title={title} />
        <CourseInfoTable
          courseInfoTableDetails={courseInfoTableDetails}
          badgeColors={badgeColors}
        />
        <RatingPriceSection
          currentRate={currentRate}
          cost={cost}
          ratingCount={ratingCount}
        />
        <HeroActions
          userIsLiked={userIsLiked}
          userIsDissLike={userIsDissLike}
        />
      </div>
    </section>
  );
};

export default DetailsHero;
