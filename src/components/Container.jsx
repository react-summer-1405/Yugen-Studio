import React from "react";

const Container = ({ children, addClass = "" , maxWidth = 'max-w-[1200px]'}) => {
  return (
    <div className={`w-[92%] mx-auto ${maxWidth} ${addClass}`}>{children}</div>
  );
};

export default Container;
