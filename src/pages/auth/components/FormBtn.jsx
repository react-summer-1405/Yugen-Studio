const FormSumbitBtn = ({ sumbitHandler, buttonText }) => {
  return (
    <button
      type="submit"
      disabled={sumbitHandler}
      className="mt-3 p-3.5 w-full rounded-full bg-(--main-blue) text-white transition-opacity duration-200 cursor-pointer hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {buttonText}
    </button>
  );
};
export default FormSumbitBtn;
