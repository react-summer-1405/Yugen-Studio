import { useContext } from "react";
import AddCommentIcon from "../svg/addCommentIcon.svg?react";
import { CommentsContext } from "../context/CommentsContext";
import { useTranslation } from "react-i18next";

const AddCommentBtn = () => {
  const { t } = useTranslation();
  const { setIsNewCommentFormOpen, setIsModalOpen } =
    useContext(CommentsContext);

  const handleAddCommentBtn = () => {
    setIsNewCommentFormOpen(true);
    setIsModalOpen(true);
  };

  return (
    <button
      type="button"
      className="flex flex-col items-center justify-center gap-4 w-full lg:w-81 h-56 rounded-3xl bg-(--main-blue) text-white cursor-pointer duration-100 hover:opacity-90 disabled:cursor-default"
      onClick={handleAddCommentBtn}
    >
      <AddCommentIcon />
      <span className="text-lg font-semibold">{t("comments.yourComment")}</span>
      <span className="text-sm">{t("comments.clickToComment")}</span>
    </button>
  );
};
export default AddCommentBtn;
