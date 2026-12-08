import { useState } from "react";
import { useParams } from "react-router-dom";
import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import { ForgotPassContext } from "./context/ForgotPassContext";
import EnterEmail from "./StepOneEnterEmail/EnterEmail";
import ResetPass from "./StepTwoResetPass/ResetPass";
import { useTranslation } from "react-i18next";

const ForgotPassSection = () => {
  const { t } = useTranslation("auth");
  const { VerifyId } = useParams();

  const forgotPassSteps = [
    { title: t("forgotPassword.steps.enterEmail") },
    { title: t("forgotPassword.steps.changePassword") },
  ];

  const forgotPassStepsComponents = [EnterEmail, ResetPass];

  const [userData, setUserData] = useState(() => ({
    email: localStorage.getItem("resetPasswordEmail") ?? "",
  }));

  return (
    <ForgotPassContext.Provider value={{ userData, setUserData }}>
      <AuthSection
        key={VerifyId ? "resetPass" : "enterEmail"}
        stepsList={forgotPassSteps}
        initialStep={VerifyId ? 2 : 1}
      >
        <AuthStepContent
          stepsList={forgotPassSteps}
          stepsComponents={forgotPassStepsComponents}
        />
      </AuthSection>
    </ForgotPassContext.Provider>
  );
};

export default ForgotPassSection;
