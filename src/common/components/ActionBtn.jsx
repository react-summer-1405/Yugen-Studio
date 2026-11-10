const ActionBtn = ({ children, addClass, onClick , as : Tag = 'button', ref}) => {
  return (
    <Tag
      // type="button"
      ref={ref}
      onClick={onClick}
      className={`size-12 rounded-full cursor-pointer ${addClass}`}
    >
      {children}
    </Tag>
  );
};

export default ActionBtn;
