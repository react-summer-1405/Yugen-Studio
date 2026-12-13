const HomeworkCardSkeleton = () => {
  return (
    <div className="min-w-0 flex flex-col gap-4 p-5 rounded-2xl border border-(--student-border) bg-(--page-bg) animate-pulse">
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 rounded-xl bg-(--gray-400)/20" />
        <div className="w-2/5 h-5 rounded-lg bg-(--gray-400)/20" />
      </div>

      <div className="flex-1 flex items-center min-h-7">
        <div className="w-4/5 h-4 rounded-lg bg-(--gray-400)/20" />
      </div>    

      <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-(--student-border)">
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-(--gray-400)/20" />
          <div className="w-20 h-4 rounded-lg bg-(--gray-400)/20" />
        </div>

        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-(--gray-400)/20" />
          <div className="w-24 h-4 rounded-lg bg-(--gray-400)/20" />
        </div>

        <div className="w-full h-10 rounded-full bg-(--gray-400)/20" />
      </div>
    </div>
  );
};

export default HomeworkCardSkeleton;