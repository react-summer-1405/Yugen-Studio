const OpenCommentsModalBtn = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      type="button"
      className="mx-auto rounded-full bg-(--action-bg) px-4 py-3 lg:py-2 text-(--action-icon) cursor-pointer duration-100 hover:opacity-85"
    >
      مشاهده بیشتر
    </button>
  );
};
export default OpenCommentsModalBtn;
