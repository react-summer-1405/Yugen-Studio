import { useTranslation } from "react-i18next";
import CloseIcon from "../../../../../../svg/cross.svg?react";
import ModalCommentForm from "./ModalCommentForm";

const ModalAddCommentButton = ({
  isReply = false,
  isOpen,
  onOpenChange,
  buttonStyle,
  buttonText,
  children,
  replyToId,
}) => {
  const { t } = useTranslation();

  return (
    <div
      className={`flex gap-2 ${isReply ? (isOpen ? "w-full flex-row" : "w-fit flex-row") : "w-full flex-col"}`}
    >
      {!isOpen ? (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          className={`w-full sm:w-fit flex items-center justify-center gap-2 rounded-full ${buttonStyle} px-3.5 py-2 transition-all cursor-pointer`}
        >
          {children}
          {buttonText}
        </button>
      ) : (
        <>
          {!isReply && (
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="hidden sm:flex w-fit h-fit items-center justify-center gap-2 rounded-full border border-(--input-border) px-4 py-2.5 text-(--text-secondary) transition-colors hover:bg-(--surface-secondary-hover) hover:text-(--text-primary) cursor-pointer"
            >
              <CloseIcon className="size-3" />
              {t("comments.cancelComment")}
            </button>
          )}
          <div className="w-full pb-5 sm:pb-0">
            <ModalCommentForm
              isReply={isReply}
              onOpenChange={onOpenChange}
              replyToId={replyToId}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default ModalAddCommentButton;
