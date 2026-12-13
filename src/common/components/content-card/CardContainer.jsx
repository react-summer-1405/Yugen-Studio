import { useNavigate } from "react-router-dom";

const CardContainer = ({
  children,
  articleWidth,
  pathId,
  path,
}) => {
  const navigateToPath = useNavigate();

  return (
    <article
      className={`relative transition-all cursor-pointer ${articleWidth}`}
      onClick={() => navigateToPath(`/${path}/details/${pathId}`)}
    >
      {children}
    </article>
  );
};

export default CardContainer;
