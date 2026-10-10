import EnterPhoneNum from "../StepOneEnterPhoneNum/EnterPhoneNum";
import VerifyOtp from "../StepTwoVerifyOtp/VerifyOtp";
import CompleteRegister from "../StepThreeCompleteRegister/CompleteRegister";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";

const RegisterContent = () => {
  const { activeStep } = useContext(StepContext);

  return (
    <div className="flex flex-1">
      {activeStep === 1 && <EnterPhoneNum />}
      {activeStep === 2 && <VerifyOtp />}
      {activeStep === 3 && <CompleteRegister />}
    </div>
  );
};

export default RegisterContent;
