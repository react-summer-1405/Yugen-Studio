import HeroActions from "./HeroActions";
import CourseImage from "./CourseImage";
import InfoTable from "./InfoTable";
import HeroTitle from "./HeroTitle";
import RatingPriceSection from "./RatingPriceSection";

const badgeColors = {
  red: "bg-[#ff595e]",
  blue: "bg-(--main-blue)",
  pink: "bg-[#ed35d6]",
};

const DetailsHero = ({ courseDetails, infoTableDetails }) => {
  const {
    title,
    // teacherName,
    currentRate,
    ratingCount,
    cost,
    // userIsLiked,
    // userIsDissLike,
    imageAddress,
    // courseStatusName,
    // courseLevelName,
  } = courseDetails;

  return (
    <section
      dir="rtl"
      className="flex flex-col-reverse md:flex-col lg:flex-row gap-6"
    >
      <CourseImage imageAddress={imageAddress} />
      <div className="py-5 flex flex-1 flex-col justify-between gap-5">
        <HeroTitle title={title} />
        <InfoTable
          infoTableDetails={infoTableDetails}
          badgeColors={badgeColors}
        />
        <RatingPriceSection
          currentRate={currentRate}
          cost={cost}
          ratingCount={ratingCount}
        />
        <HeroActions reserveInfo={courseDetails} />
      </div>
    </section>
  );
};

export default DetailsHero;
