import Container from "../../../components/Container";
import { Link } from "react-router-dom";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import { useTranslation } from "react-i18next";
import StudentOne from "../svg/people/studentOne.svg?react";
import StudentTwo from "../svg/people/studentTwo.svg?react";
import StudentThree from "../svg/people/studentThree.svg?react";
import TeacherOne from "../svg/people/teacherOne.svg?react";
import TeacherTwo from "../svg/people/teacherTwo.svg?react";
import TeacherThree from "../svg/people/teacherThree.svg?react";

const HeroState = ({ number, text, addClass, IconOne, IconTwo, IconThree }) => {
  return (
    <div className={`flex items-center gap-1 ${addClass}`}>
      <div className="flex -space-x-2.75">
        <IconOne className="size-8 border-2 border-(--page-bg) rounded-full" />
        <IconTwo className="size-8 border-2 border-(--page-bg) rounded-full" />
        <IconThree className="size-8 border-2 border-(--page-bg) rounded-full" />
      </div>

      <p className="text-sm whitespace-nowrap text-(--text-primary)">
        <span className="font-bold">{number}</span> {text}
      </p>
    </div>
  );
};

const HeroSection = () => {
  const { t } = useTranslation("landing");

  return (
    <Container as="section" addClass="mt-10 lg:mt-17" maxWidth="max-w-[1300px]">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-0 items-center justify-between">
        <HeroSectionsMainText
          addClass="order-1 lg:order-2 lg:w-[33%]"
          titleTextLineOne={t("hero.titleLineOne")}
          titleTextLineTwo={t("hero.titleLineTwo")}
          textLineOne={t("hero.descriptionLineOne")}
          textLineTwo={t("hero.descriptionLineTwo")}
        />

        <div className="order-2 lg:order-1 flex flex-col gap-3 items-center lg:items-start w-full lg:w-[23%]">
          <HeroState
            number="+100"
            text={t("hero.activeStudents")}
            addClass={"me-5 lg:me-0"}
            IconOne={StudentOne}
            IconTwo={StudentTwo}
            IconThree={StudentThree}
          />
          <HeroState
            number="+50"
            text={t("hero.topTeachers")}
            addClass={"ms-15 lg:ms-0"}
            IconOne={TeacherOne}
            IconTwo={TeacherTwo}
            IconThree={TeacherThree}
          />
        </div>

        <div className="order-3 lg:order-3 flex flex-col items-center lg:items-end w-full lg:w-[23%]">
          <p className="mb-3 text-center text-base leading-6 font-medium text-(--text-primary) lg:text-start">
            {t("hero.ctaLineOne")}
            <br />
            {t("hero.ctaLineTwo")}
          </p>

          <Link
            to="/courses"
            className="rounded-full bg-(--action-bg) px-5 py-2.5 text-sm font-medium text-(--white) transition hover:opacity-90 active:scale-[0.97]"
          >
            {t("hero.coursesButton")}
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default HeroSection;
