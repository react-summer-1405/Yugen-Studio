import React from "react";
import { Link } from "react-router-dom";
import Container from "../../../components/Container";
import BgLine from "../svg/teachersSectionBorderLine.svg?react";
import teacherImgOne from "../../../assets/image/TeachersSectionImage1.png";
import teacherImgTwo from "../../../assets/image/TeachersSectionImage2.png";
import teacherImgThree from "../../../assets/image/TeachersSectionImage3.png";
import RateOne from "../svg/medal-first-place.svg?react";
import RateTwo from "../svg/medal-second-place.svg?react";
import RateThree from "../svg/medal-third-place.svg?react";
import StarOne from "../svg/Star1.svg?react";
import StarTwo from "../svg/Star2.svg?react";

const teachersList = [
  {
    name: "محمدحسین بحرالعلومی",
    img: teacherImgOne,
    rate: { number: "4.8", Icon: RateOne },
    addClass: "lg:order-2 lg:-mt-30",
  },
  {
    name: "محسن اسفندیاری",
    img: teacherImgThree,
    rate: { number: "4.2", Icon: RateTwo },
    addClass: "lg:order-3 lg:mt-30",
  },
  {
    name: "محمدحسین خلیل‌پور",
    img: teacherImgTwo,
    rate: { number: "4.1", Icon: RateThree },
    addClass: "lg:order-1 lg:mt-20",
  },
];

const TeachersRated = ({ img, rate, name, addClass, Icon }) => {
  return (
    <div
      className={`w-50 h-50 flex flex-col items-center justify-center gap-2 text-white ${addClass}`}
    >
      <div className="size-25 rounded-full overflow-hidden">
        <img src={img} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="bold text-xl flex flex-row-reverse items-center">
        <Icon />
        <span>{rate}</span>
      </div>
      <h3>{name}</h3>
    </div>
  );
};

const TeachersSection = () => {
  return (
    <Container
      as="section"
      addClass=" md:w-[85%]! lg:w-[98%]! mt-20"
      maxWidth="max-w-[1700px]"
    >
      <div className="bg-(--teachers-bg) rounded-4xl px-6 lg:px-10 py-8 flex items-center gap-10 flex-col lg:flex-row lg:justify-center">
        <div className="w-full lg:w-[40%]">
          <h2 className="text-2xl bold text-(--teachers-text)">
            اساتید برتر هفته آکادمی
          </h2>

          <p className="text-[20px] leading-8 text-(--teachers-muted) mt-5">
            در هفته جاری، اکادمی برنامه‌نویسی ما مفتخر است که از اساتید برتر خود
            تقدیر کند. این اساتید با دانش عمیق و تجربه گسترده خود در زمینه‌های
            مختلف برنامه‌نویسی، نه تنها به ارتقاء مهارت‌های دانشجویان کمک
            کرده‌اند، بلکه با برگزاری کارگاه‌ها و جلسات مشاوره، فضایی پویا و
            انگیزشی را برای یادگیری فراهم آورده‌اند.
          </p>

          <Link
            to="/teachers"
            className="mt-10 block w-fit rounded-full px-6 py-3 text-(--teachers-text) bg-(--main-blue) transition-all hover:bg-(--main-blue)/80"
          >
            صفحه اساتید
          </Link>
        </div>

        <div className="w-full md:w-[80%] lg:w-[58%] bg-(--teachers-panel-bg) rounded-3xl h-180 lg:h-100 flex items-center justify-center relative">
          <div className="w-full h-full overflow-hidden absolute top-0 left-0">
            <BgLine className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 rotate-90 lg:rotate-0 w-180 lg:w-[110%]" />
          </div>
          <div className="w-full h-25 relative z-10 flex flex-col lg:flex-row items-center justify-center gap-15 lg:gap-0">
            {teachersList.map(({ name, img, rate, addClass }, index) => (
              <TeachersRated
                key={index}
                name={name}
                img={img}
                rate={rate.number}
                addClass={addClass}
                Icon={rate.Icon}
              />
            ))}
          </div>
          <StarOne className="size-9 absolute -top-2 left-20" />
          <StarTwo className="size-10 absolute -bottom-3 right-5" />
        </div>
      </div>
    </Container>
  );
};

export default TeachersSection;
