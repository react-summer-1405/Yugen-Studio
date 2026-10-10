import EnterPhoneNum from "../StepOneEnterPhoneNum/EnterPhoneNum";
import VerifyOtp from "../StepTwoVerifyOtp/VerifyOtp";

const LoginContent = ({ activeStep }) => {
  return (
    <div className="flex flex-1">
      {activeStep === 1 && <EnterPhoneNum />}
      {activeStep === 2 && <VerifyOtp />}
    </div>
  );
};

export default LoginContent;
