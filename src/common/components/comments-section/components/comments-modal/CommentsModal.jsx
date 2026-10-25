import { Dialog } from "radix-ui";
import { Drawer } from "vaul";
import { useQueries } from "@tanstack/react-query";
import { useContext } from "react";
import OpenCommentsModalBtn from "./components/OpenCommentsModalBtn";
import CommentsModalHeader from "./components/CommentsModalHeader";
import CommentModalScrollContent from "./components/comment-modal-content/CommentModalScrollContent";
import { CommentsContext } from "../../context/CommentsContext";

const mobileSnapPoints = [1];

const CommentsModal = () => {
  const {
    comments,
    isModalOpen,
    setIsModalOpen,
    setIsNewCommentFormOpen,
    contentTitle,
    getRepliesFn,
    commentsQueryKey,
  } = useContext(CommentsContext);

  const isDesktop = window.matchMedia("(min-width: 640px)").matches;
  const Modal = isDesktop ? Dialog : Drawer;

  const handleModalChange = (open) => {
    setIsModalOpen(open);
    if (!open) setIsNewCommentFormOpen(false);
  };

  const replyQueries = useQueries({
    queries: (comments ?? []).map((comment) => ({
      queryKey: ["commentReply", ...commentsQueryKey, comment.id],
      queryFn: () => getRepliesFn(comment.id),
      enabled: isModalOpen,
      staleTime: 5 * 60 * 1000,
    })),
  });

  console.log(comments.map((comment) => console.log(comment.id)));

  return (
    <Modal.Root
      open={isModalOpen}
      onOpenChange={handleModalChange}
      {...(!isDesktop && {
        snapPoints: mobileSnapPoints,
        handleOnly: true,
        fadeFromIndex: 0,
      })}
    >
      <OpenCommentsModalBtn
        onClick={() => {
          setIsNewCommentFormOpen(false);
          handleModalChange(true);
        }}
      />
      <Modal.Portal>
        <Modal.Overlay className="fixed inset-0 z-100 bg-black/60" />
        <Modal.Content
          dir="rtl"
          className="reserve-sheet fixed top-1/2 left-1/2 z-200 flex size-full lg:w-[60%] lg:h-[80%] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-t-4xl lg:rounded-4xl bg-(--page-bg) p-6 text-(--text-primary)"
        >
          {!isDesktop && (
            <div className="mb-4 cursor-grab group">
              <div className="bg-(--input-placeholder)/25 transition-colors w-14 h-1.5 mx-auto rounded-full group-hover:bg-(--input-placeholder)/35" />
              <Drawer.Handle
                style={{ width: "100%", backgroundColor: "transparent" }}
              />
            </div>
          )}
          <CommentsModalHeader contentTitle={contentTitle} modalType={Modal} />
          <CommentModalScrollContent
            replyQueries={replyQueries}
            comments={comments}
          />
        </Modal.Content>
      </Modal.Portal>
    </Modal.Root>
  );
};

export default CommentsModal;
