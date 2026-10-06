import React from "react";

const ActionBtn = ({addClass}) => {
  return (
    <button type="button" className={`w-12 h-12 rounded-full ${addClass}`}></button>
  );
};

export default ActionBtn;
