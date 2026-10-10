import StepCounter from "../components/StepCounter";
import LoginContent from "./components/LoginContent";

const LoginSection = () => {
  const loginSteps = [
    { title: "واردکردن شماره همراه" },
    {
      title: "تایید کد ارسال شده دو مرحله‌ای",
      titleDesc: "( درصورت فعال بودن دو مرحله‌ای )",
    },
  ];

  const step = 2;

  return (
    <>
      <div className="flex flex-col py-10 px-20 gap-30 size-full">
        <StepCounter steps={loginSteps} activeStep={step} />
        <LoginContent activeStep={step} />
      </div>
    </>
  );
};
export default LoginSection;
