import React from "react";
import photo from "../svg/test.svg";
import Calendar from "../svg/calendar.svg?react";
import View from "../svg/view.svg?react";

const ContentCard = ({ variant }) => {
  const articleWidth = (variant == "course") ? 'w-80 sm:w-85' : 'w-95 sm:w-110 lg:w-115 xl:120' 
  return (
    <article dir="rtl" className={articleWidth}>
      <div className="w-full h-65 sm:h-77 truncate rounded-4xl overflow-hidden">
        <img
          src={photo}
          alt="card photo"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-3">
        <h3 className="text-2xl bold text-(--text-primary)">دوره طراحی سایت</h3>

        {variant == "course" && (
          <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
            <span>محمدحسین بحرالعلومی</span>

            <div className="whitespace-nowrap flex gap-1 bold text-(--text-primary) mt-1">
              <span>500.000</span>
              <span className="text-(--text-primary)/80">تومان</span>
            </div>
          </div>
        )}

        {variant == "blog" && (
          <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
            <span>محمدحسین بحرالعلومی</span>

            <div className="whitespace-nowrap flex gap-3 bold mt-1">
              <span className="flex items-center gap-1">
                <span>22 اردیبهشت 1403</span>
                <Calendar />
              </span>

              <span className="flex items-center gap-1">
                <span>200</span>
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
