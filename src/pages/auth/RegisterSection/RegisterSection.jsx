import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import EnterPhoneNum from "./StepOneEnterPhoneNum/EnterPhoneNum";
import CompleteRegister from "./StepThreeCompleteRegister/CompleteRegister";
import VerifyOtp from "./StepTwoVerifyOtp/VerifyOtp";

const RegisterSection = () => {
  const registerSteps = [
    { title: "واردکردن شماره همراه" },
    { title: "تایید کد ارسال شده" },
    { title: "وارد کردن اطلاعات شخصی" },
  ];

  const registerStepsComponents = [EnterPhoneNum, VerifyOtp, CompleteRegister];

  return (
    <AuthSection stepsList={registerSteps}>
      <AuthStepContent
        stepsList={registerSteps}
        stepsComponents={registerStepsComponents}
      />
    </AuthSection>
  );
};
export default RegisterSection;
