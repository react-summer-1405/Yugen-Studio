const AuthBackBtn = ({ text, icon: Icon, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-fit flex items-center mx-auto gap-2 rounded-full mt-5 border border-(--input-border) px-4 py-3 text-[16px] font-medium text-(--main-blue) transition-colors hover:bg-(--surface-secondary-hover) cursor-pointer"
    >
      <span className="translate-y-px">{text}</span>
      <Icon className="size-6.5" />
    </button>
  );
};
export default AuthBackBtn;
