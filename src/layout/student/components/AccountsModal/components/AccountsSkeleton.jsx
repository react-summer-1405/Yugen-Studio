const AccountsSkeleton = () => {
  return (
    <div className="flex flex-col gap-2 animate-pulse">
      {[...Array(2)].map((_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-2xl p-2">
          <div className="flex flex-1 min-w-0 items-center gap-3">
            <div className="size-14 shrink-0 rounded-full bg-(--filter-inputs)" />
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-5 w-28 rounded-md bg-(--filter-inputs)" />
              <div className="h-4 w-20 rounded-md bg-(--filter-inputs)" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-full bg-(--filter-inputs)" />
            {index !== 0 && (
              <div className="size-7 rounded-full bg-(--filter-inputs)" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
export default AccountsSkeleton;
