import AuthSection from "../components/AuthSection";
import AuthStepContent from "../components/AuthStepContent";
import EnterEmail from "./StepOneEnterEmail/EnterEmail";
import EnterNewPass from "./StepTwoEnterNewPass/EnterNewPass";

const ForgotPassSection = () => {
  const forgotPassSteps = [
    { title: "واردکردن ایمیل" },
    {
      title: "واردکردن رمز عبور جدید",
    },
  ];

  const forgotPassStepsComponents = [EnterEmail, EnterNewPass];


  return (
    <AuthSection stepsList={forgotPassSteps}>
      <AuthStepContent
        stepsList={forgotPassSteps}
        stepsComponents={forgotPassStepsComponents}
      />
    </AuthSection>
  );
};
export default ForgotPassSection;
