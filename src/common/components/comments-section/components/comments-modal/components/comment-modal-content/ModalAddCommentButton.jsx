import CloseIcon from "../../../../../../svg/cross.svg?react";
import ModalCommentForm from "./ModalCommentForm";

const ModalAddCommentButton = ({
  isReply = false,
  isOpen,
  onOpenChange,
  buttonStyle,
  buttonText,
  children,
}) => {
  return (
    <div className={`flex ${isReply ? "flex-row" : "flex-col"} gap-2 w-full`}>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          className={`w-fit flex items-center gap-2 rounded-full ${buttonStyle} px-4 py-2.5 transition-color cursor-pointer`}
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
              className="w-fit h-fit flex items-center justify-center gap-2 rounded-full border border-(--input-border) px-4 py-2.5 text-(--text-secondary) transition-colors hover:bg-(--surface-secondary-hover) hover:text-(--text-primary) cursor-pointer"
            >
              <CloseIcon className="size-3" />
              لغو نظر
            </button>
          )}
          <div className={isReply ? "w-2/3" : "w-full"}>
            <ModalCommentForm isReply={isReply} onOpenChange={onOpenChange} />
          </div>
        </>
      )}
    </div>
  );
};

export default ModalAddCommentButton;
