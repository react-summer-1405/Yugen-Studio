import Container from "../../../components/Container";
import ServicesCard from "./ServicesCard";
import Credential from "../svg/Credential.svg?react";
import Taskdaily from "../svg/Taskdaily.svg?react";
import Messageuser from "../svg/Messageuser.svg?react";
import Joblink from "../svg/Joblink.svg?react";
import SectionsTitle from "./SectionsTitle";
import { useTranslation } from "react-i18next";
import { landingReveal } from "@/utils/scrollReveal";

const ServicesSection = () => {
  const { t } = useTranslation("landing");

  const services = [
    {
      title: t("services.credential.title"),
      description: t("services.credential.description"),
      Icon: Credential,
    },
    {
      title: t("services.exams.title"),
      description: t("services.exams.description"),
      Icon: Taskdaily,
    },
    {
      title: t("services.consultation.title"),
      description: t("services.consultation.description"),
      Icon: Messageuser,
    },
    {
      title: t("services.jobs.title"),
      description: t("services.jobs.description"),
      Icon: Joblink,
    },
  ];

  return (
    <Container
      as="section"
      addClass="md:w-[85%]! lg:w-[98%]! mt-20"
      maxWidth="max-w-[1700px]"
      reveal={landingReveal}
    >
      <SectionsTitle
        text={t("services.sectionTitle")}
        addClass="w-full sm:w-97"
      />

      <div className="flex flex-wrap gap-5 justify-between">
        {services.map((service, index) => (
          <ServicesCard key={index} index={index} {...service} />
        ))}
      </div>
    </Container>
  );
};

export default ServicesSection;
