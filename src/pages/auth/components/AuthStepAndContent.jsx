import { useState } from "react";
import { StepContext } from "../context/StepContext";
import AuthStepper from "./AuthStepper";

const AuthStepAndContent = ({ stepsList, children }) => {
  const [activeStep, setActiveStep] = useState(1);
  const nextStep = () => setActiveStep((prev) => prev + 1);
  const prevStep = () => setActiveStep((prev) => prev - 1);

  return (
    <>
      <div className="flex flex-col py-10 px-20 gap-20 size-full">
        <StepContext.Provider
          value={{ activeStep, setActiveStep, nextStep, prevStep }}
        >
          <AuthStepper stepsList={stepsList} />
          {children}
        </StepContext.Provider>
      </div>
    </>
  );
};
export default AuthStepAndContent;
