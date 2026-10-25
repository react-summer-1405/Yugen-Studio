import { useNavigate } from "react-router-dom";

const CardContainer = ({
  children,
  image,
  articleWidth,
  pathId,
  title,
  path,
}) => {
  const navigateToPath = useNavigate();

  return (
    <article
      dir="rtl"
      className={`relative transition-all ${articleWidth}`}
      onClick={() => navigateToPath(`/${path}/details/${pathId}`)}
    >
      <div className="w-full h-65 sm:h-77 rounded-4xl overflow-hidden shadow-sm cursor-pointer">
        <img
          src={
            // image ||
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10"
          }
          alt="card photo"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-3">
        <h2 className="bold text-2xl h-7.5 truncate" title={title}>
          {title ?? "نام پیش فرض"}
        </h2>
        {children}
      </div>
    </article>
  );
};

export default CardContainer;
