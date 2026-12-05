const SubmitBtn = ({ disabled = false, text = "اعمال تغییرات" }) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="rounded-full bg-(--main-blue) px-6 py-3 text-(--white) bold cursor-pointer transition-all hover:opacity-85 active:scale-95 mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {text}
    </button>
  );
};
export default SubmitBtn;
