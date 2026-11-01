const NotificationSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      <div className="flex items-center gap-4 w-full my-4">
        <div className="w-14 h-3 rounded bg-(--skeleton-bg)"></div>
        <div className="flex-1 h-0.5 bg-(--skeleton-bg)"/>
      </div>

      {[...Array(2)].map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 w-full bg-(--main-blue)/5 rounded-2xl p-4"
        >
          <div className="size-12 shrink-0 rounded-2xl bg-(--skeleton-bg)"></div>

          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="w-4/5 h-3 rounded bg-(--skeleton-bg)"></div>
            <div className="w-2/5 h-2.5 rounded bg-(--skeleton-bg)"></div>
          </div>

          <div className="size-9 shrink-0 rounded-full bg-(--skeleton-bg)"></div>
        </div>
      ))}
    </div>
  );
};

export default NotificationSkeleton;
