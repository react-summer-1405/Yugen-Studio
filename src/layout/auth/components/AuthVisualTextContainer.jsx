import { useTranslation } from "react-i18next";

const AuthVisualTextContainer = () => {
  const { t } = useTranslation("auth");

  return (
    <div className="mt-14">
      <h1 className="text-[32px] font-bold text-(--text-primary)">
        {t("visual.title")}
      </h1>

      <p className="mt-3 text-[20px] font-semibold text-(--text-secondary)">
        {t("visual.description")}
      </p>
    </div>
  );
};

export default AuthVisualTextContainer;
