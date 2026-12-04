const MyCommentsSkeleton = () => {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      {[...Array(2)].map((_, index) => (
        <div key={index} className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="size-14 shrink-0 rounded-full bg-(--gray-400)/30" />
            <div className="flex flex-col gap-2">
              <div className="w-24 h-4 rounded-md bg-(--gray-400)/30" />
              <div className="w-32 h-3 rounded-md bg-(--gray-400)/30" />
            </div>
          </div>
          <div className="w-3/4 h-5 rounded-md bg-(--gray-400)/30" />
          <div className="flex flex-col gap-2">
            <div className="w-full h-4 rounded-md bg-(--gray-400)/30" />
            <div className="w-full h-4 rounded-md bg-(--gray-400)/30" />
            <div className="w-2/3 h-4 rounded-md bg-(--gray-400)/30" />
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-6 rounded-md bg-(--gray-400)/30" />
            <div className="w-10 h-6 rounded-md bg-(--gray-400)/30" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyCommentsSkeleton;
