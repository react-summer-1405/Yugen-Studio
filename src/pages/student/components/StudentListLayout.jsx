const StudentListLayout = ({
  title,
  toolbar,
  pagination,
  children,
  isPlaceholderData,
}) => {
  return (
    <div className="w-full min-w-0 min-h-full flex flex-col gap-5">
      <h1 className="bold text-xl">{title}</h1>

      {toolbar && (
        <div className="flex flex-col lg:flex-row gap-5">{toolbar}</div>
      )}

      <section
        className={`min-w-0 flex-1 flex flex-col rounded-2xl bg-(--student-card-bg) p-4`}
      >
        <div className={`flex-1 min-w-0`}>{children}</div>

        {pagination && (
          <div className="flex justify-center min-w-0">{pagination}</div>
        )}
      </section>
    </div>
  );
};

export default StudentListLayout;
