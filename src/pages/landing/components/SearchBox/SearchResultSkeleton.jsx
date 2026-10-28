const SearchResultSkeleton = () => {
  return (
    <div className=" p-2 animate-pulse flex items-center gap-4 rounded-2xl">
      <div className="size-18 shrink-0 rounded-xl bg-(--skeleton-bg)" />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="h-4 w-[65%] rounded-lg bg-(--skeleton-bg)" />
        <div className="h-3 w-[85%] rounded-lg bg-(--skeleton-bg)" />
        <div className="h-3 w-[40%] rounded-lg bg-(--skeleton-bg) md:hidden" />
      </div>

      <div className="hidden h-4 w-24 shrink-0 rounded-lg bg-(--skeleton-bg) md:block" />

      <div className="size-9 shrink-0 rounded-full bg-(--skeleton-bg)" />
    </div>
  );
};

export default SearchResultSkeleton;
