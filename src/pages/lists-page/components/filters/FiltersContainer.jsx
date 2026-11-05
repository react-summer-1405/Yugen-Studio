const FiltersContainer = ({ Icon, htmlFor, label, children }) => {
  return (
    <div className="flex flex-col gap-1 mt-5">
      <label htmlFor={htmlFor} className="flex items-center gap-1 ">
        {Icon && <Icon className="size-5" />}
        {label}
      </label>

      {children}
    </div>
  );
};
export default FiltersContainer;
