const StudentListLayout = ({ title, toolbar, pagination, children }) => {
  return (
    <div className="min-h-full flex flex-col gap-5">
      <h1 className="bold text-xl">{title}</h1>

      {toolbar && <div className="flex flex-col lg:flex-row gap-5">{toolbar}</div>}

      <section className="min-h-80 flex-1 rounded-2xl bg-(--student-card-bg) p-4">
        <div className="flex-1">{children}</div>

        {pagination && <div className="flex justify-center">{pagination}</div>}
      </section>
    </div>
  );
};

export default StudentListLayout;
