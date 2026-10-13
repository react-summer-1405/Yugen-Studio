const FetchLoading = ({size='size-3'}) => {
  return (
    <div className="flex flex-row items-center py-3 justify-center gap-2 w-full">
      <div className={`rounded-full bg-(--main-blue) animate-bounce ${size}`} />
      <div className={`rounded-full bg-(--main-blue) animate-bounce [animation-delay:-.3s] ${size}`} />
      <div className={`rounded-full bg-(--main-blue) animate-bounce [animation-delay:-.5s] ${size}`}/>
    </div>
  );
}

export default FetchLoading;
