import React from "react";

const HeroSectionsMainText = ({
  addClass = "",
  boldTitleAddClass = "",
  titleTextLineOne = "",
  titleTextLineTwo = "",
  textLineOne = "",
  textLineTwo,
}) => {
  return (
    <div className={`text-center w-full ${addClass}`}>
      <h1
        className={`text-3xl md:text-4xl lg:text-[40px] leading-14 text-(--text-primary) bold ${boldTitleAddClass}`}
      >
        {titleTextLineOne}
        <br />
        {titleTextLineTwo}
      </h1>

      <p className="text-sm md:text-base text-(--text-primary)/60 leading-7 mx-auto mt-4">
        {textLineOne}&nbsp;
        <br className="hidden sm:block" />
        {textLineTwo}
      </p>
    </div>
  );
};

export default HeroSectionsMainText;
