import AuthStepAndContent from "../components/AuthStepAndContent";
import RegisterContent from "./components/RegisterContent";

const RegisterSection = () => {
  const registerSteps = [
    { title: "واردکردن شماره همراه" },
    { title: "تایید کد ارسال شده" },
    { title: "وارد کردن اطلاعات شخصی" },
  ];

  return (
    <AuthStepAndContent stepsList={registerSteps}>
      <RegisterContent />
    </AuthStepAndContent>
  );
};
export default RegisterSection;
