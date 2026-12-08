import { useTranslation } from "react-i18next";
import CommentCardSkeleton from "../../../../common/components/comments-section/components/CommentCardSkeleton";

const CommentsSectionSkeleton = () => {
    const { i18n } = useTranslation();
  const skeletonStyle = "animate-pulse rounded-full bg-(--skeleton-bg)";

  return (
    <section dir={i18n.dir()} className="flex flex-col gap-6 mt-10">
      <div className={`${skeletonStyle} h-6 w-48`} />
      <div className="h-fit flex flex-col lg:flex-row gap-4">
        <div
          className={`${skeletonStyle} w-full lg:w-81 h-56 shrink-0 rounded-3xl!`}
        />
        <div className="flex flex-col md:flex-row items-center gap-5">
          {[...Array(4)].map((_, index) => (
            <CommentCardSkeleton
              key={index}
              addClass={index === 3 ? "hidden 2xl:flex" : ""}
            />
          ))}
        </div>
      </div>

      <div className={`${skeletonStyle} mx-auto h-10 w-32`} />
    </section>
  );
};

export default CommentsSectionSkeleton;
