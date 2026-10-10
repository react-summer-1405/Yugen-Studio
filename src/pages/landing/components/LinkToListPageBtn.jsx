import { Link } from "react-router-dom";

const LinkToListPageBtn = ({link}) => {
  return (
    <Link
      to={link}
      className={
        "w-fit px-5 py-2 bg-(--action-bg) text-(--white) block rounded-full mx-auto mt-5 transition-all hover:bg-(--action-bg)/95 active:scale-[0.9]"
      }
    >
      مشاهده بیشتر
    </Link>
  );
};
export default LinkToListPageBtn;
