const badgeColors = {
  red: "bg-[#ff595e]",
  blue: "bg-(--main-blue)",
  pink: "bg-[#ed35d6]",
};

const DetailsHero = ({
  title,
  image,
  courseInfoRows = [],
  rating = 1,
  commentsCount = 0,
  price,
  primaryAction = { label: "رزرو دوره" },
  secondaryAction = { label: "اضافه به لیست موردعلاقه" },
  liked = false,
  disliked = false,
  onLike,
  onDislike,
}) => {
  return (
    <section
      dir="rtl"
      className="flex flex-col-reverse md:flex-col lg:flex-row gap-6"
    >
      <div className="w-full flex-1 min-h-80 lg:min-h-80 rounded-3xl overflow-hidden bg-[#f2df4e]">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <div
              dir="ltr"
              className="flex items-end justify-end size-28 p-2 bg-[#fff774] text-[#333333] text-6xl font-black tracking-tighter shadow-[0_10px_12px_#00000055]"
            >
              JS
            </div>
          </div>
        )}
      </div>

      <div className="py-5 flex flex-1 flex-col justify-between gap-5">
        <h1 className="text-3xl bold text-(--text-primary)">{title}</h1>
        <div className="flex flex-col gap-3">
          {courseInfoRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={`grid grid-cols-2 gap-y-3 lg:gap-0 rounded-xl lg:border-2 lg:border-(--gray-400) lg:overflow-hidden ${row.length === 2 ? "lg:w-1/2 lg:grid-cols-2" : "lg:w-full lg:grid-cols-4"}`}
            >
              {row.map((item) => (
                <div
                  key={item.label}
                  className="flex min-h-20 flex-col justify-center items-start gap-2 p-3 border-y border-l odd:border-r border-(--gray-400) odd:rounded-r-xl even:rounded-l-xl lg:border-0 lg:odd:border-r-0 lg:nth-[2]:rounded-none lg:not-last:border-l-2"
                >
                  <span className="text-[14px] text-(--text-secondary)">
                    {item.label}
                  </span>
                  <span
                    className={
                      item.badge
                        ? `rounded-full w-fit px-2 py-0.5 text-[16px] text-(--white) ${badgeColors[item.badge]}`
                        : "text-[16px] text-(--text-primary)"
                    }
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="py-3 flex items-center justify-between flex-wrap gap-3 text-(--text-primary)">
          <div className="flex items-center gap-2 text-[16px]">
            <span>( {rating} )</span>

            <span className="relative text-xl text-[24px]">
              <span className="text-(--gray-400)">★★★★★</span>
              <span className="absolute top-0 left-0 overflow-hidden whitespace-nowrap text-yellow-300">
                ★★★★★
              </span>
            </span>

            <span>( {commentsCount} ) نظرات</span>
          </div>

          {price != null && (
            <p className="flex gap-2 items-end text-[24px] font-bold">
              {price === 0 ? (
                "رایگان"
              ) : (
                <>
                  {price.toLocaleString("fa-IR")}
                  <span className="font-medium text-lg -translate-y-0.5">
                    تومان
                  </span>
                </>
              )}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[20px]">
          <button
            type="button"
            onClick={primaryAction.onClick}
            className="hidden md:flex items-center justify-center gap-2 min-h-11 py-3 flex-1 min-w-32 rounded-full bg-(--main-blue) text-white cursor-pointer transition-opacity hover:opacity-85"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <path d="M9 8h6M9 12h6M9 16h3" />
            </svg>
            {primaryAction.label}
          </button>

          <button
            type="button"
            onClick={secondaryAction.onClick}
            className="flex items-center justify-center gap-2 min-h-11 py-3 flex-2 min-w-44 rounded-full bg-(--action-bg) text-(--action-icon) cursor-pointer transition-opacity hover:opacity-85"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16v12l-3 4H7l-3-4V4Z" />
              <path d="M4 14h5l2 3h2l2-3h5M8 8h8" />
            </svg>
            {secondaryAction.label}
          </button>

          <button
            type="button"
            onClick={onLike}
            aria-label="پسندیدن"
            aria-pressed={liked}
            className={`flex items-center justify-center size-15 shrink-0 rounded-full cursor-pointer transition-colors ${liked ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12.48 3a2.2 2.2 0 0 1 2.95-.99 2.22 2.22 0 0 1 1.3 2.44Z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onDislike}
            aria-label="نپسندیدن"
            aria-pressed={disliked}
            className={`flex items-center justify-center size-15 rounded-full border cursor-pointer transition-colors ${disliked ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              className="rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12.48 3a2.2 2.2 0 0 1 2.95-.99 2.22 2.22 0 0 1 1.3 2.44Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default DetailsHero;
