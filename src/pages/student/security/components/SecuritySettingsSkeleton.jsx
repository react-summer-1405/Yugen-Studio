const SecurityFieldSkeleton = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-2 rounded-2xl border border-(--student-border) p-4 sm:p-6">
      <div className="flex flex-col gap-3 flex-1 min-w-0">
        <div className="h-5 w-28 rounded-md bg-(--skeleton-bg)" />
        <div className="h-4 w-full max-w-90 rounded-md bg-(--skeleton-bg)" />
      </div>

      <div className="w-full sm:w-1/2 2xl:w-1/3">
        <div className="h-14 w-full rounded-full bg-(--skeleton-bg)" />
      </div>
    </div>
  );
};

const SecuritySettingsSkeleton = () => {
  return (
    <section dir="rtl" className="w-full p-1 sm:p-5 animate-pulse">
      <div className="mb-8 flex items-center gap-4">
        <div className="rounded-3xl size-17 shrink-0 bg-(--skeleton-bg)" />

        <div className="flex flex-col gap-3 flex-1 min-w-0">
          <div className="h-7 w-40 rounded-lg bg-(--skeleton-bg)" />
          <div className="h-5 w-full max-w-110 rounded-md bg-(--skeleton-bg)" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:gap-5">
          <SecurityFieldSkeleton />
          <SecurityFieldSkeleton />

          <div className="flex items-center justify-between gap-5 rounded-2xl border border-(--student-border) p-6">
            <div className="flex flex-col gap-3 flex-1 min-w-0">
              <div className="h-5 w-40 max-w-full rounded-md bg-(--skeleton-bg)" />
              <div className="h-4 w-full max-w-125 rounded-md bg-(--skeleton-bg)" />
            </div>

            <div className="h-8 w-14 shrink-0 rounded-full bg-(--skeleton-bg)" />
          </div>
        </div>

        <div className="flex justify-end">
          <div className="h-13 sm:h-11 w-full sm:w-40 rounded-full bg-(--skeleton-bg)" />
        </div>
      </div>
    </section>
  );
};

export default SecuritySettingsSkeleton;
