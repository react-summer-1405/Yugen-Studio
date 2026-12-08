import { useTranslation } from "react-i18next";

const DetailsDescriptionSkeleton = () => {
  const { i18n } = useTranslation();
  const skeletonStyle = "animate-pulse rounded-full bg-(--skeleton-bg)";

  const paragraphs = [
    ["w-full", "w-full", "w-4/5"],
    ["w-full", "w-full", "w-full", "w-2/3"],
    ["w-full", "w-3/4"],
  ];

  return (
    <section dir={i18n.dir()} className="mt-10 flex flex-col gap-5">
      <div className={`${skeletonStyle} h-7 w-40`} />

      <div className="flex flex-col gap-7">
        {paragraphs.map((lines, index) => (
          <div key={index} className="flex flex-col gap-3">
            {lines.map((width, lineIndex) => (
              <div
                key={lineIndex}
                className={`${skeletonStyle} h-5 ${width}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex items-center gap-2">
          <div className={`${skeletonStyle} h-6 w-25`} />
          <div className={`${skeletonStyle} h-8 w-40`} />
        </div>
        <div className={`${skeletonStyle} h-10 w-44`} />
      </div>
    </section>
  );
};

export default DetailsDescriptionSkeleton;
