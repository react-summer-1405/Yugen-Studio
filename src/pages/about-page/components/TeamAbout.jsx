import { useTranslation } from "react-i18next";
import { CodeXml } from "lucide-react";
import { teamMembers } from "../data/aboutData";
import TeamMember from "./TeamMember";

const TeamAbout = () => {
  const { t } = useTranslation("common");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="size-14 flex items-center justify-center rounded-2xl bg-(--main-blue)/10 text-(--main-blue)">
          <CodeXml size={28} />
        </div>

        <h2 className="text-2xl font-bold">{t("about.team.title")}</h2>

        <p className="text-(--text-secondary) leading-8">
          {t("about.team.description")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {teamMembers.map((member) => (
          <TeamMember key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
};

export default TeamAbout;
