import StepCounter from "./components/StepCounter";
import EnterPhoneNum from "./StepOneEnterPhoneNum/EnterPhoneNum";
import VerifyOtp from "./StepThreeVerifyOtp/VerifyOtp";
import CompleteRegister from "./StepTwoCompleteResgister/CompleteRegister";

const RegisterSection = () => {
  const registerSteps = [
    { title: "واردکردن شماره همراه" },
    { title: "تایید کد ارسال شده" },
    { title: "وارد کردن اطلاعات شخصی" },
  ];

  const steps = 1;

  return (
    <>
      <div className="flex flex-col p-20">
        <StepCounter steps={registerSteps} activeStep={0} />

        {steps === 1 && <EnterPhoneNum />}
        {steps === 2 && <CompleteRegister />}
        {steps === 3 && <VerifyOtp />}
      </div>
    </>
  );
};
export default RegisterSection;
