const TeacherCardSkeleton = () => {
  return (
    <article className="min-w-100 flex-1 max-w-130 flex flex-col gap-4 shadow-sm p-3 rounded-2xl animate-pulse">
      <div className="h-55 rounded-2xl bg-(--skeleton-bg)"></div>

      <div className="flex items-start justify-between gap-3">
        <div className="w-35 h-5 rounded-lg bg-(--skeleton-bg)"></div>
        <div className="w-12 h-4 rounded-lg bg-(--skeleton-bg)"></div>
      </div>

      <div className="h-9 rounded-full bg-(--skeleton-bg)"></div>
    </article>
  );
};

export default TeacherCardSkeleton;
