import RegisterContent from "./components/RegisterContent";
import StepCounter from "../components/StepCounter";

const RegisterSection = () => {
  const registerSteps = [
    { title: "واردکردن شماره همراه" },
    { title: "تایید کد ارسال شده" },
    { title: "وارد کردن اطلاعات شخصی" },
  ];

  const step = 3;

  return (
    <>
      <div className="flex flex-col py-10 px-20 gap-30 size-full">
        <StepCounter steps={registerSteps} activeStep={step} />
        <RegisterContent activeStep={step} />
      </div>
    </>
  );
};
export default RegisterSection;
