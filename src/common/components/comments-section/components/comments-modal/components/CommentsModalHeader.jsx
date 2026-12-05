// import { Dialog } from "radix-ui";
import CloseIcon from "../../../../../svg/cross.svg?react";

const CommentsModalHeader = ({
  contentTitle,
  modalType,
  title = "نظرات دانشجوها و اساتید",
}) => {
  const Modal = modalType;
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="flex flex-col lg:flex-row lg:flex-nowrap items-start lg:items-center gap-2">
        <Modal.Title className="text-2xl bold">{title}</Modal.Title>
        <Modal.Description className="text-sm lg:text-lg text-(--text-secondary)">
          ( {contentTitle} )
        </Modal.Description>
      </div>
      <Modal.Close asChild>
        <button
          type="button"
          className="text-xl lg:text-lg flex items-center gap-2 rounded-full border border-(--main-red) px-4 py-1.5 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
        >
          <CloseIcon className="stroke-(--main-red)" />
          بستن
        </button>
      </Modal.Close>
    </header>
  );
};
export default CommentsModalHeader;
