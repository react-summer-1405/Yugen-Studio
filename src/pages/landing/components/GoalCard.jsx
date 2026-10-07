import React from 'react'

const GoalCard = ({ title, description, Image }) => {
  return (
    <article className="group flex max-w-81 flex-col h-120 rounded-2xl overflow-hidden border border-(--gary-400)
    bg-(--page-bg) px-5 pt-6 pb-3 transition-color duration-300 hover:border-(--main-blue) hover:outline-(--main-blue) hover:outline-2">
      <h3 className="text-xl bold text-(--text-primary)">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-base text-(--text-primary)/60">
        {description}
      </p>

      <div className="flex justify-center mt-auto pt-6">
        <Image className=" w-full h-auto max-h-55" />
      </div>
    </article>
  );
};

export default GoalCard;