const ContentImage = ({ imageAddress }) => {
  return (
    <div className="relative flex-1 min-h-80 rounded-3xl overflow-hidden bg-(--main-blue)/20 shadow-sm">
      <img
        src={
          // imageAddress ||
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10"
        }
        alt="card photo"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
};
export default ContentImage;
