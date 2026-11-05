const DetailHeader = ({ fullName, courses }) => {
  return (
    <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-(--service-bg) rounded-3xl overflow-hidden p-6 md:p-10 max-w-300 mx-auto ">
      <div className="w-full md:w-1/2 flex flex-col items-start gap-5">
        <span className="text-sm bold text-(--main-blue)">پروفایل مدرس</span>

        <h1 className="text-3xl md:text-4xl bold">{fullName}</h1>

        <p className="text-sm text-(--main-blue)">مدرس آکادمی بحر</p>

        <p className="text-sm text-(--text-secondary)">
          دوره‌های این مدرس رو بررسی کن و آموزش بعدی ات رو انتخاب کن.
        </p>
        <span className="text-xs text-(--text-muted)">
          ({courses?.length || 0} دوره قابل نمایش)
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="h-55 min-w-50 max-w-80 rounded-2xl overflow-hidden bg-(--main-blue)/10 shadow-md">
          <img
            src="https://t3.ftcdn.net/jpg/08/12/63/16/360_F_812631683_ek5GhlY2zdlSILJMT7pHFujzi37i4Os4.jpg"
            alt={fullName}
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
export default DetailHeader;
