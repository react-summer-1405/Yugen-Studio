const ServicesCard = ({ title, description, Icon }) => {
  return (
    <article
      className="py-2 sm:py-0 h-30 sm:h-30 w-full md:w-[calc(50%-10px)] flex items-center gap-5 border sm:border-2 border-(--gray-400) rounded-4xl
    bg-(--service-bg) px-5 transition-colors duration-300 hover:border-(--main-blue) group"
    >
      <div
        className="size-14 sm:size-18 rounded-full bg-(--page-bg) border sm:border-2 border-(--gray-400) flex items-center
      justify-center transition-colors duration-300 group-hover:border-(--main-blue) shrink-0"
      >
        <Icon className="size-1/2" />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg sm:text-xl bold text-(--text-primary)">{title}</h3>

        <p className="text-sm sm:text-base leading-6 text-(--text-primary)/60">
          {description}
        </p>
      </div>
    </article>
  );
};

export default ServicesCard;
