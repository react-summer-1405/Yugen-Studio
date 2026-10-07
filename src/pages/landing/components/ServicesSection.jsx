import React from "react";
import Container from "../../../components/Container";
import ServicesCard from "./ServicesCard";
import Credential from "../svg/Credential.svg?react";
import Taskdaily from "../svg/Taskdaily.svg?react";
import Messageuser from "../svg/Messageuser.svg?react";
import Joblink from "../svg/Joblink.svg?react";
import SectionsTitle from "./SectionsTitle";

const services = [
  {
    title: "مدرک معتبر",
    description: "با مدرک ما می‌توانید به راحتی در همه جا استخدام بشید",
    Icon: Credential,
  },
  {
    title: "آزمون ها",
    description:
      "با آزمون های تعیین سطح شما میتوانید سطح دانش خودتون رو بسنجید",
    Icon: Taskdaily,
  },
  {
    title: "مشاوره ۲۴ ساعته",
    description: "مشاورین ما ۲۴ ساعته جوابگوی سوال های شما هستند",
    Icon: Messageuser,
  },
  {
    title: "فرصت‌های شغلی",
    description:
      "با توجه به سطح توانایی شما فرصت های شغلی به شما پیشنهاد داده میشه",
    Icon: Joblink,
  },
];

const ServicesSection = () => {
  return (
    <Container addClass="w-[95%]!" maxWidth="max-w-[1360px] mt-30">
      <SectionsTitle
        text="خدماتی که ما در طی دوره‌ها به شما ارائه میدیم"
        addClass="w-97"
      />

      <div className="flex flex-wrap gap-5 justify-between">
        {services.map((service, index) => (
          <ServicesCard key={index} {...service} />
        ))}
      </div>
    </Container>
  );
};

export default ServicesSection;
