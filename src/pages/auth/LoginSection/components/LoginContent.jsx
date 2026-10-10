import { useContext } from "react";
import EnterPhoneNum from "../StepOneEnterPhoneNum/EnterPhoneNum";
import VerifyOtp from "../StepTwoVerifyOtp/VerifyOtp";
import { StepContext } from "../../context/StepContext";

const LoginContent = () => {
  const { activeStep } = useContext(StepContext);

  return (
    <div className="flex flex-1">
      {activeStep === 1 && <EnterPhoneNum />}
      {activeStep === 2 && <VerifyOtp />}
    </div>
  );
};

export default LoginContent;
