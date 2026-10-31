import { useState } from "react";
import { useParams } from "react-router-dom";
import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import { ForgotPassContext } from "./context/ForgotPassContext";
import EnterEmail from "./StepOneEnterEmail/EnterEmail";
import ResetPass from "./StepTwoResetPass/ResetPass";

const ForgotPassSection = () => {
  const { VerifyId } = useParams();

  const forgotPassSteps = [
    { title: "واردکردن ایمیل" },
    { title: "تغییر رمز عبور" },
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
