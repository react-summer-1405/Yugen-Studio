import { useTranslation } from "react-i18next";

const DetailsHeroSkeleton = ({ isCourse }) => {
  const { i18n } = useTranslation();
  const skeletonStyle = "animate-pulse bg-(--skeleton-bg) rounded-full";

  return (
    <section
      dir={i18n.dir()}
      className="flex flex-col-reverse md:flex-col lg:flex-row gap-6"
    >
      <div className="flex-1">
        <div className={`${skeletonStyle} size-full rounded-3xl!`} />
      </div>

      <div className="py-5 flex flex-1 flex-col justify-between gap-5">
        <div className={`${skeletonStyle} h-9 w-3/4 lg:w-1/2 rounded-lg`} />
        <div className="flex flex-col gap-3">
          {[4, 4].map((count, rowIndex) => (
            <div
              key={rowIndex}
              className={`grid grid-cols-2 gap-y-3 rounded-xl lg:border-2 lg:border-(--skeleton-bg) lg:overflow-hidden ${count === 2 ? "lg:w-1/2" : "lg:grid-cols-4"}`}
            >
              {[...Array(count)].map((_, index) => (
                <div
                  key={index}
                  className="flex min-h-20 flex-col justify-center items-start gap-2 p-3 border-y border-e odd:border-s border-(--skeleton-bg) odd:rounded-s-xl even:rounded-e-xl lg:border-0 lg:odd:border-s-0 lg:nth-[2]:rounded-none lg:not-last:border-e-2"
                >
                  <div className={`${skeletonStyle} h-3 w-16`} />
                  <div className={`${skeletonStyle} h-6 w-24`} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="py-3 flex flex-col md:flex-row justify-between gap-4">
          <div className={`${skeletonStyle} h-7 w-60`} />
          {isCourse && <div className={`${skeletonStyle} h-8 w-32`} />}
        </div>
        <div className="flex flex-wrap-reverse items-center gap-3">
          <div className={`${skeletonStyle} h-14 w-full md:flex-1`} />
          <div className={`${skeletonStyle} h-14 flex-2`} />
          <div className={`${skeletonStyle} size-15 shrink-0`} />
          <div className={`${skeletonStyle} size-15 shrink-0`} />
        </div>
      </div>
    </section>
  );
};

export default DetailsHeroSkeleton;
