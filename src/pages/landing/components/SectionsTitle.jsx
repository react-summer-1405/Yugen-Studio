import React from "react";

const SectionsTitle = ({ text = "", addClass = "" }) => {
  return (
    <h2
      className={`mb-10 text-center leading-10 text-2xl mx-auto md:text-3xl bold text-(--text-primary) ${addClass}`}
    >
      {text}
    </h2>
  );
};

export default SectionsTitle;
