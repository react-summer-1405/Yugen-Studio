const CompareRow = ({ title, firstValue, secondValue }) => {
  return (
    <div className="flex flex-col gap-3 p-4 rounded-2xl bg-(--surface-secondary)">
      <span className="text-sm text-(--text-secondary) text-center">
        {title}
      </span>

      <div className="grid grid-cols-2 gap-4 text-center text-(--text-primary)">
        <div>{firstValue ?? "—"}</div>
        <div>{secondValue ?? "—"}</div>
      </div>
    </div>
  );
};

export default CompareRow;
