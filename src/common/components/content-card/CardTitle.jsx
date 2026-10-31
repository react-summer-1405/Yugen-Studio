const CardTitle = ({title}) => {
  return (
    <h2 className="bold text-2xl h-7.5 truncate" title={title}>
      {title ?? "نام پیش فرض"}
    </h2>
  );
};
export default CardTitle;
