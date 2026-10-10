import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import EnterUserInfo from "./StepOneEnterUserInfo/EnterUserInfo";
import VerifyOtp from "./StepTwoVerifyOtp/VerifyOtp";

const LoginSection = () => {
  const loginSteps = [
    { title: "واردکردن شماره همراه" },
    {
      title: "تایید کد ارسال شده دو مرحله‌ای",
      titleDesc: "( درصورت فعال بودن دو مرحله‌ای )",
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
