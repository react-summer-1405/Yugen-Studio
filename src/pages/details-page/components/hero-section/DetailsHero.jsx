import HeroActions from "./HeroActions";
import InfoTable from "./InfoTable";
import HeroTitle from "./HeroTitle";
import RatingPriceSection from "./RatingPriceSection";

const badgeColors = {
  red: "bg-[#ff595e]",
  blue: "bg-(--main-blue)",
  pink: "bg-[#ed35d6]",
};

const DetailsHero = ({
  contentDetails,
  infoTableDetails,
  heroActions,
  image,
  contentDetailsRate,
}) => {
  return (
    <section
      dir="rtl"
      className="flex flex-col-reverse md:flex-col lg:flex-row gap-6"
    >
      {image}

      <div className="py-5 flex flex-1 flex-col justify-between gap-5">
        <HeroTitle title={contentDetails.title} />
        <InfoTable
          infoTableDetails={infoTableDetails}
          badgeColors={badgeColors}
        />
        <RatingPriceSection
          currentRate={
            contentDetailsRate
          }
          cost={contentDetails.cost}
          ratingCount={
            contentDetails.studentCount ?? contentDetails.inUsersFavoriteCount
          }
        />
        {heroActions && <HeroActions heroActions={heroActions} />}
      </div>
    </section>
  );
};

export default DetailsHero;
