import LoadingSpinner from "../../../common/svg/loadingSpinner.svg?react";
const FormSumbitBtn = ({ isPending, buttonText, loadingText }) => {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="mt-3 p-3.5 w-full rounded-full bg-(--main-blue) text-white transition-opacity duration-200 cursor-pointer hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-80"
    >
      <div className=" flex justify-center items-center gap-3">
        {isPending && <LoadingSpinner className="size-6" />}
        {isPending ? (loadingText ?? buttonText) : buttonText}
      </div>
    </button>
  );
};
export default FormSumbitBtn;
