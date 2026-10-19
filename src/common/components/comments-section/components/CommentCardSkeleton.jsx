const CommentCardSkeleton = ({ addClass = "" }) => {
  return (
    <article
      className={`flex flex-col justify-between gap-5 w-full lg:w-81 h-56 rounded-3xl bg-(--comment-card-bg) p-4 animate-pulse ${addClass}`}
    >
      <div className="flex flex-col items-start gap-3 w-full">
        <div className="h-5 w-2/3 rounded-lg bg-(--skeleton-bg)" />
        <div className="flex flex-col gap-2 w-full">
          <div className="h-3.5 w-full rounded-lg bg-(--skeleton-bg)" />
          <div className="h-3.5 w-5/6 rounded-lg bg-(--skeleton-bg)" />
          <div className="h-3.5 w-3/5 rounded-lg bg-(--skeleton-bg)" />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 w-3/4">
          <div className="size-10 shrink-0 rounded-full bg-(--skeleton-bg)" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-3.5 w-3/4 rounded-lg bg-(--skeleton-bg)" />
            <div className="h-3 w-1/2 rounded-lg bg-(--skeleton-bg)" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="size-5 rounded-md bg-(--skeleton-bg)" />
          <div className="size-5 rounded-md bg-(--skeleton-bg)" />
        </div>
      </div>
    </article>
  );
};

export default CommentCardSkeleton;
