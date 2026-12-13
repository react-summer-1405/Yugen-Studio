import { Dialog } from "radix-ui";
import { Drawer } from "vaul";
import { useQueries } from "@tanstack/react-query";
import { useContext } from "react";
import OpenCommentsModalBtn from "./components/OpenCommentsModalBtn";
import CommentsModalHeader from "./components/CommentsModalHeader";
import CommentModalScrollContent from "./components/comment-modal-content/CommentModalScrollContent";
import { CommentsContext } from "../../context/CommentsContext";
import { useTranslation } from "react-i18next";

const mobileSnapPoints = [1];

const CommentsModal = ({ readOnly = false, buttonClassName }) => {
  const { t } = useTranslation();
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
    if (!open && !readOnly) setIsNewCommentFormOpen(false);
  };

  const replyQueries = useQueries({
    queries: readOnly
      ? []
      : (comments ?? []).map((comment) => ({
          queryKey: ["commentReply", ...commentsQueryKey, comment.id],
          queryFn: () => getRepliesFn(comment.id),
          enabled: isModalOpen,
          staleTime: 5 * 60 * 1000,
        })),
  });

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
      {comments.length > 0 && (
        <OpenCommentsModalBtn
          addClass={buttonClassName}
          showArrow={readOnly}
          onClick={() => {
            if (!readOnly) setIsNewCommentFormOpen(false);
            handleModalChange(true);
          }}
        />
      )}
      <Modal.Portal>
        <Modal.Overlay className="fixed inset-0 z-200 bg-black/60 backdrop-blur-xs reserve-overlay" />
        <Modal.Content className="reserve-sheet fixed top-1/2 left-1/2 z-300 flex size-full lg:w-[60%] lg:h-[80%] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-t-4xl lg:rounded-4xl bg-(--page-bg) p-6 text-(--text-primary)">
          {!isDesktop && (
            <div className="mb-4 cursor-grab group">
              <div className="bg-(--input-placeholder)/25 transition-colors w-14 h-1.5 mx-auto rounded-full group-hover:bg-(--input-placeholder)/35" />
              <Drawer.Handle
                style={{ width: "100%", backgroundColor: "transparent" }}
              />
            </div>
          )}
          <CommentsModalHeader
            contentTitle={contentTitle}
            modalType={Modal}
            title={readOnly ? t("comments.yourComments") : undefined}
          />
          <CommentModalScrollContent
            replyQueries={replyQueries}
            comments={comments}
            readOnly={readOnly}
          />
        </Modal.Content>
      </Modal.Portal>
    </Modal.Root>
  );
};

export default CommentsModal;
