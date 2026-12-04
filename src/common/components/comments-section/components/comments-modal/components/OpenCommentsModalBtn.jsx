import ArrowDown from "@/common/svg/arrowDown.svg?react";

const OpenCommentsModalBtn = ({
  onClick,
  addClass = "mx-auto rounded-full bg-(--action-bg) px-4 py-3 lg:py-2 text-(--action-icon) cursor-pointer duration-100 hover:opacity-85",
  showArrow = false,
}) => {
  return (
    <button onClick={onClick} type="button" className={addClass}>
      مشاهده بیشتر
      {showArrow && <ArrowDown className="size-4 rotate-90" />}
    </button>
  );
};
export default OpenCommentsModalBtn;
