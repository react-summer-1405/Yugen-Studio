import { useState } from "react";
import { StepContext } from "../context/StepContext";
import AuthStepper from "./AuthStepper";
import MobileHeader from "./MobileHeader";

const AuthSection = ({ stepsList, children, initialStep = 1 }) => {
  const [activeStep, setActiveStep] = useState(initialStep);

  const nextStep = () => setActiveStep((prev) => prev + 1);
  const prevStep = () => setActiveStep((prev) => prev - 1);

  return (
    <StepContext.Provider
      value={{ activeStep, setActiveStep, nextStep, prevStep }}
    >
      <div className="flex size-full flex-col gap-10 pb-10 sm:px-6 2xl:gap-30 2xl:px-20 lg:py-10">
        <div className="flex flex-col gap-10">
          <MobileHeader />
          <AuthStepper stepsList={stepsList} />
        </div>
        {children}
      </div>
    </StepContext.Provider>
  );
};

export default AuthSection;
