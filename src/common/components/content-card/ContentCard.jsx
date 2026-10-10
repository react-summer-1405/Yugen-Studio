import React from "react";
import Calendar from "../../svg/calendar.svg?react";
import View from "../../svg/view.svg?react";
import { dateConversion } from "../../../utils/dateConversion";

const ContentCard = ({ variant , title , teacherName , cost , imageAddress , startTime , currentRegistrants}) => {
  const articleWidth = (variant == "course") ? 'w-80 sm:w-85' : 'w-95 sm:w-110 lg:w-115 xl:120' 
  return (
    <article className={articleWidth}>
      <div className="w-full h-65 sm:h-77 rounded-4xl overflow-hidden shadow-md">
        <img
          src={imageAddress || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10'}
          alt="card photo"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-3">
        <h3 className="text-2xl bold truncate h-8 text-(--text-primary)">{title}</h3>

        {variant == "course" && (
          <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
            <span>{teacherName}</span>

            <div className="whitespace-nowrap flex gap-1 bold text-(--text-primary) mt-1">
              <span>{cost.toLocaleString()}</span>
              <span className="text-(--text-primary)/80">تومان</span>
            </div>
          </div>
        )}

        {variant == "blog" && (
          <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
            <span>{teacherName}</span>

            <div className="whitespace-nowrap flex gap-3 bold mt-1">
              <span className="flex items-center gap-1">
                <span>{dateConversion(startTime)}</span>
                <Calendar />
              </span>

              <span className="flex items-center gap-1">
                <span>{currentRegistrants}</span>
                <View/>
              </span>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default ContentCard;
