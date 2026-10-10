import AuthStepAndContent from "../components/AuthStepAndContent";
import LoginContent from "./components/LoginContent";

const LoginSection = () => {
  const loginSteps = [
    { title: "واردکردن شماره همراه" },
    {
      title: "تایید کد ارسال شده دو مرحله‌ای",
      titleDesc: "( درصورت فعال بودن دو مرحله‌ای )",
    },
  ];

  return (
    <AuthStepAndContent stepsList={loginSteps}>
      <LoginContent />
    </AuthStepAndContent>
  );
};
export default LoginSection;
