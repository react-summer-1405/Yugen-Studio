import React from "react";

const ContentSkeleton = ({ variant }) => {
  const articleWidth = (variant == "course")? "w-80 sm:w-85" : "w-95 sm:w-110 lg:w-115 xl:w-120";

  return (
    <article className={`${articleWidth} animate-pulse`}>
      <div className="w-full h-65 sm:h-77 rounded-4xl overflow-hidden bg-(--skeleton-bg) shadow-md" />

      <div className="mt-3">
        <div className="h-8 w-3/4 rounded-md bg-(--skeleton-bg)" />

        <div className="flex items-center justify-between gap-3 mt-2">
          <div className="h-4 w-24 rounded-md bg-(--skeleton-bg)" />

          {variant == "course" ? (
            <div className="h-5 w-20 rounded-md bg-(--skeleton-bg)" />
          ) : (
            <div className="flex gap-3">
              <div className="h-4 w-20 rounded-md bg-(--skeleton-bg)" />
              <div className="h-4 w-12 rounded-md bg-(--skeleton-bg)" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ContentSkeleton;
