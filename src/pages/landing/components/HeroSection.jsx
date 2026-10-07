import React from "react";
import Container from "../../../components/Container";
import { Link } from "react-router-dom";

const HeroState = ({ number, text, addClass }) => {
  return (
    <div className={`flex items-center gap-1 ${addClass}`}>
      <div className="flex -space-x-2">
        <span className="size-8 border-2 border-(--page-bg) rounded-full bg-(--gray-400)" />
        <span className="size-8 border-2 border-(--page-bg) rounded-full bg-(--gray-400)" />
        <span className="size-8 border-2 border-(--page-bg) rounded-full bg-(--gray-400)" />
      </div>

      <p className="text-sm whitespace-nowrap text-(--text-primary)">
        <span className="font-bold">{number}</span> {text}
      </p>
    </div>
  );
};

const HeroSection = () => {
  return (
    <Container addClass="mt-10 lg:mt-17" maxWidth="max-w-320">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-0 items-center justify-between">
        <div className="order-1 lg:order-2 text-center w-full lg:w-[33%]">
          <h1 className="text-3xl md:text-4xl lg:text-[40px] leading-14 text-(--text-primary) bold">
            آموزش مدرن
            <br />
            پیشرفت سریع
          </h1>

          <p className="text-sm md:text-base text-(--text-primary)/60 leading-7 mx-auto mt-4">
            آکادمی آموزش تخصصی برنامه نویسی بحر&nbsp;
            <br className="hidden sm:block" />
            از کودکی تا بزرگسال 
          </p>
        </div>

        <div className="order-2 lg:order-1 flex flex-col gap-3 items-center lg:items-start w-full lg:w-[23%]">
          <HeroState
            number="+100"
            text="دانشجو فعال در دوره"
            addClass={"ml-5 lg:ml-0"}
          />
          <HeroState number="+50" text="استاد برتر جهان" addClass={"mr-15 lg:mr-0"} />
        </div>

        <div className="order-3 lg:order-3 flex flex-col items-center lg:items-end w-full lg:w-[23%]">
          <p className="mb-3 text-center text-base leading-6 font-medium text-(--text-primary) lg:text-right">
            همین حالا
            <br />
            شروع کن به یادگیری!
          </p>

          <Link
            to="/courses"
            className="rounded-full bg-(--action-bg) px-5 py-2.5 text-sm font-medium text-(--white) transition hover:opacity-90 active:scale-[0.97]"
          >
            جدیدترین دوره‌ها
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default HeroSection;
