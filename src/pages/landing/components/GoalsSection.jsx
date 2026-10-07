import React from "react";
import TalentImage from "../svg/TalentImage.svg?react";
import MotivationImage from "../svg/MotivationImage.svg?react";
import EducationImage from "../svg/EducationImage.svg?react";
import CareerImage from "../svg/CareerImage.svg?react";
import Container from "../../../components/Container";
import GoalCard from "./GoalCard";
import GoalsLine from "../svg/goalsLine.svg?react";

const goals = [
  {
    title: "استعدادیابی",
    description:
      "یافتن رگه‌های علاقه و استعداد در دوره‌های پایتون، استعداد‌یابی صرف نظر از سن، رشته تحصیلی، جغرافیا و جنسیت و ...",
    Image: TalentImage,
  },
  {
    title: "راهنمایی و ایجاد انگیزه",
    description:
      "آشنایی با پیشه‌های تکنولوژیک از زبان‌های کدنویسی تا نگاه عمیق محور برای تحریک ذهنیت خلاق در طول فرآیند آموزش",
    Image: MotivationImage,
  },
  {
    title: "آموزش‌های تخصصی",
    description:
      "کارگاه‌های تخصصی و تکمیلی برای کار با پلتفرم‌های بازاری جهانی و برگزاری پژوهش‌های تیمی رقابتی برای تقویت روحیه کار تیمی و ...",
    Image: EducationImage,
  },
  {
    title: "آماده سازی برای بازار کار",
    description:
      "جلسات تنظیم رزومه برای ساخت اشتراک رزومه فنی، فرصت‌های داخلی و بین‌المللی کارآموزی و آماده سازی برای شرکت‌ها",
    Image: CareerImage,
  },
];

const GoalsSection = () => {
  return (
    <section className="relative mt-15 md:mt-20">
    <GoalsLine className="absolute top-[67.18%] -translate-y-1/2 left-360 w-fit -z-10 hidden lg:block pointer-events-none "/>
    <GoalsLine className="absolute top-[50%] -translate-y-1/2 left-0 w-fit -z-10 hidden lg:block pointer-events-none"/>
  
    <Container
      addClass="w-[95%]!"
      maxWidth="max-w-[1450px]"
    >
      <h2 className="mb-10 text-center text-2xl bold text-(--text-primary) md:text-3xl">
        اهداف ما در آکادمی
      </h2>
  
      <div className="mx-auto flex w-full flex-col items-center gap-5 md:flex-row md:flex-wrap md:justify-center md:gap-10 lg:flex-nowrap lg:gap-10">
        {goals.map((goal , index) => (
          <GoalCard key={index} {...goal} />
        ))}
      </div>
    </Container>
  </section>
  );
};

export default GoalsSection;
