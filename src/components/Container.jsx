import React from "react";

const Container = ({ children, addClass = "" , maxWidth = 'max-w-[1500px]'}) => {
  return (
    <div className={`w-[95%] mx-auto ${maxWidth} ${addClass}`}>{children}</div>
  );
};

export default Container;
