import { useState } from "react";
import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import EnterEmail from "./StepOneEnterPhoneNum/EnterEmail";
import CompleteRegister from "./StepThreeCompleteRegister/CompleteRegister";
import VerifyOtp from "./StepTwoVerifyOtp/VerifyOtp";
import { RegisterContext } from "./context/RegisterContext";
import { useTranslation } from "react-i18next";

const RegisterSection = () => {
  const { t } = useTranslation("auth");

  const registerSteps = [
    { title: t("forgotPassword.steps.enterEmail") },
    { title: t("register.steps.verifyCode") },
    { title: t("register.steps.personalInfo") },
  ];

  const registerStepsComponents = [EnterEmail, VerifyOtp, CompleteRegister];

  const [registerData, setRegisterData] = useState({
    gmail: "",
    phoneNumber: "",
    password: "",
  });

  return (
    <RegisterContext.Provider value={{ registerData, setRegisterData }}>
      <AuthSection stepsList={registerSteps}>
        <AuthStepContent
          stepsList={registerSteps}
          stepsComponents={registerStepsComponents}
        />
      </AuthSection>
    </RegisterContext.Provider>
  );
};
export default RegisterSection;
