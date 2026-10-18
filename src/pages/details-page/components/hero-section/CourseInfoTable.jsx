const CourseInfoTable = ({ courseInfoTableDetails, badgeColors }) => {
  return (
    <div className="flex flex-col gap-3">
      {courseInfoTableDetails.map((row, rowIndex) => (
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
  );
};
export default CourseInfoTable;
