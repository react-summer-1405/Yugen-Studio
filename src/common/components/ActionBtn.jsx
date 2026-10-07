import React from "react";

const ActionBtn = ({children , addClass, onClick}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`size-12 rounded-full cursor-pointer ${addClass}`}
    >
      {children}
    </button>
  );
};

export default ActionBtn;
