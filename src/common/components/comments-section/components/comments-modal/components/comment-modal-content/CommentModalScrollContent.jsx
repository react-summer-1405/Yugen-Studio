import ModalCommentItem from "../modal-comment-item/ModalCommentItem";
import ModalAddCommentButton from "./ModalAddCommentButton";
import AddCommentIcon from "../../../../svg/addCommentIcon.svg?react";
import { useContext } from "react";
import { CommentsContext } from "../../../../context/CommentsContext";

const CommentModalScrollContent = ({ courseComments, replyQueries }) => {
  const { isNewCommentFormOpen, setIsNewCommentFormOpen } =
    useContext(CommentsContext);

  return (
    <div className="mt-3 flex-1 overflow-y-auto">
      <ModalAddCommentButton
        isOpen={isNewCommentFormOpen}
        onOpenChange={setIsNewCommentFormOpen}
        buttonStyle="bg-(--main-blue) text-white mb-5"
        buttonText="نظر شما"
      >
        <AddCommentIcon className="size-6.5" />
      </ModalAddCommentButton>
      <div className="flex flex-col gap-6">
        {courseComments?.map((comment, index) => (
          <ModalCommentItem
            key={comment.id}
            comment={comment}
            replyQuery={replyQueries[index]}
          />
        ))}
      </div>
    </div>
  );
};
export default CommentModalScrollContent;
