const ActionBtn = ({ children, addClass, onClick , as : Tag = 'button'}) => {
  return (
    <Tag
      // type="button"
      onClick={onClick}
      className={`size-12 rounded-full cursor-pointer ${addClass}`}
    >
      {children}
    </Tag>
  );
};

export default ActionBtn;
