import { useState } from "react";
import CopyLinkIcon from "../svg/copyLinkIcon.svg?react";
import RatingStar from "../svg/star.svg?react";

const DetailsDescription = () => {
  const placeholderText =
    "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.";

  const [isCopied, setIsCopied] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleCopyLink = () => {
    setIsCopied(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  return (
    <section dir="rtl" className="mt-10 flex flex-col gap-5">
      <h2 className="text-[20px] bold text-(--text-secondary)">توضیحات دوره</h2>
      <div className="flex flex-col gap-7 text-[16px] lg:text-lg text-justify">
        {Array.from({ length: 3 }, (_, index) => (
          <p key={index}>{placeholderText}</p>
        ))}
      </div>
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-[16px] bold text-(--main-blue)">
            امتیاز بدید
          </span>
          <div
            className="flex flex-row-reverse gap-1 items-center"
            onMouseLeave={() => setHoveredRating(0)}
          >
            {[...Array(5)].map((_, index) => (
              <RatingStar
                key={index}
                onMouseEnter={() => setHoveredRating(index + 1)}
                className={`cursor-pointer transition-colors duration-100 ${
                  index < hoveredRating ? "text-amber-300" : "text-[#D9D9D9]"
                }`}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopyLink}
          className={`${isCopied ? "bg-(--main-blue)/90 text-white" : "hover:bg-(--main-blue)/10"} flex items-center justify-center gap-2 rounded-full border border-(--main-blue) w-55 px-5 py-2 text-[16px] text-(--main-blue) duration-100 cursor-pointer`}
        >
          <CopyLinkIcon
            className={isCopied ? "text-(--white)" : "text-(--main-blue)"}
          />
          {isCopied ? "لینک کپی شد!" : "کپی کردن لینک صفحه"}
        </button>
      </div>
    </section>
  );
};

export default DetailsDescription;
