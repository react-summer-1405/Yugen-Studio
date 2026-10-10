import { useContext } from "react";
import { StepContext } from "../context/StepContext";

const AuthStepContent = ({ stepsComponents, stepsList }) => {
  const { activeStep } = useContext(StepContext);

  const CurrentStep = stepsComponents[activeStep - 1];

  return (
    <div className="flex flex-1">
      {CurrentStep && <CurrentStep stepsList={stepsList} />}
    </div>
  );
};

export default AuthStepContent;
