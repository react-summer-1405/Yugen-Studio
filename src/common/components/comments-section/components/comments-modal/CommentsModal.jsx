import { Dialog } from "radix-ui";
import { useQueries } from "@tanstack/react-query";
import { getCourseCommentReplies } from "../../../../../core/services/comments/comments.service";
import OpenCommentsModalBtn from "./components/OpenCommentsModalBtn";
import CommentsModalHeader from "./components/CommentsModalHeader";
import CommentModalScrollContent from "./components/comment-modal-content/CommentModalScrollContent";
import { useContext } from "react";
import { CommentsContext } from "../../context/CommentsContext";

const CommentsModal = () => {
  const {
    courseComments,
    isModalOpen,
    setIsModalOpen,
    setIsNewCommentFormOpen,
    courseTitle,
  } = useContext(CommentsContext);

  const handleModalChange = (open) => {
    setIsModalOpen(open);
    if (!open) setIsNewCommentFormOpen(false);
  };

  const replyQueries = useQueries({
    queries: (courseComments ?? []).map((comment) => ({
      queryKey: ["commentReply", comment.courseId, comment.id],
      queryFn: () =>
        getCourseCommentReplies({
          CourseId: comment.courseId,
          CommentId: comment.id,
        }),
      enabled: isModalOpen,
      staleTime: 5 * 60 * 1000,
    })),
  });

  return (
    <Dialog.Root open={isModalOpen} onOpenChange={handleModalChange}>
      <OpenCommentsModalBtn
        onClick={() => {
          setIsNewCommentFormOpen(false);
          handleModalChange(true);
        }}
      />
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/60" />
        <Dialog.Content
          dir="rtl"
          className="fixed top-1/2 left-1/2 z-200 flex size-full lg:w-[60%] lg:h-[80%] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden lg:rounded-4xl bg-(--page-bg) p-6 text-(--text-primary)"
        >
          <CommentsModalHeader courseTitle={courseTitle} />
          <CommentModalScrollContent
            replyQueries={replyQueries}
            courseComments={courseComments}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CommentsModal;
