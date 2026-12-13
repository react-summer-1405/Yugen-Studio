import { useTranslation } from "react-i18next";
import { Send, ArrowUpRight } from "lucide-react";

const TeamMember = ({ member }) => {
  const { t } = useTranslation("common");

  const name = t(`about.team.members.${member.id}.name`);
  const role = t(`about.team.members.${member.id}.role`);
  const description = t(`about.team.members.${member.id}.description`);

  return (
    <div className="p-6 md:p-8 flex flex-col gap-6 rounded-3xl border border-(--gray-400) hover:border-(--main-blue)/50 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <div className="size-16 shrink-0 flex items-center justify-center rounded-full bg-(--main-blue)/10 text-(--main-blue) text-2xl font-bold">
          {name.charAt(0)}
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold">{name}</h3>

          <span className="text-base text-(--text-secondary)">{role}</span>
        </div>
      </div>

      <p className="flex-1 text-base leading-7 text-(--text-secondary)">
        {description}
      </p>

      <div className="pt-4 border-t border-(--gray-400)">
        {member.telegram ? (
          <a
            dir="ltr"
            href={`https://t.me/${member.telegram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit px-4 py-2.5 flex items-center gap-2 rounded-full bg-(--main-blue)/10 text-(--main-blue) text-sm hover:bg-(--main-blue) hover:text-white transition-colors duration-200"
          >
            <Send size={16} />@{member.telegram}
            <ArrowUpRight size={14} />
          </a>
        ) : (
          <span className="text-sm text-(--text-muted)">
            {t("about.notAvailable")}
          </span>
        )}
      </div>
    </div>
  );
};

export default TeamMember;
