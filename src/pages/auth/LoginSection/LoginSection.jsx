import { useTranslation } from "react-i18next";
import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import EnterUserInfo from "./StepOneEnterUserInfo/EnterUserInfo";
import VerifyOtp from "./StepTwoVerifyOtp/VerifyOtp";

const LoginSection = () => {
  const { t } = useTranslation("auth");

  const loginSteps = [
    { title: t("forgotPassword.steps.enterEmail") },
    {
      title: t("login.steps.verifyTwoFactor"),
      titleDesc: t("login.steps.twoFactorHint"),
    },
  ];

  const loginStepsComponents = [EnterUserInfo, VerifyOtp];

  return (
    <AuthSection stepsList={loginSteps}>
      <AuthStepContent
        stepsList={loginSteps}
        stepsComponents={loginStepsComponents}
      />
    </AuthSection>
  );
};
export default LoginSection;
