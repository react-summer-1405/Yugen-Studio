import React from "react";

const Container = ({ children, addClass = "" , maxWidth = 'max-w-[1500px]' , as:Tag='div'}) => {
  return (
    <Tag className={`w-[95%] mx-auto ${maxWidth} ${addClass}`}>{children}</Tag>
  );
};

export default Container;
