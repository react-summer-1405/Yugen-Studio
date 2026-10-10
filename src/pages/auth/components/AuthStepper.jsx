import { useContext } from "react";
import { StepContext } from "../context/StepContext";

const AuthStepper = ({ stepsList }) => {
  const { activeStep } = useContext(StepContext);

  return (
    <ol dir="rtl" className="flex flex-col lg:flex-row w-full gap-4">
      {stepsList.map((step, index) => {
        const isActive = index + 1 === activeStep;
        const isCompleted = index + 1 < activeStep;

        return (
          <li
            key={step.title}
            className={`flex flex-1 flex-col gap-2 ${isCompleted ? "opacity-50" : "opacity-100"}`}
          >
            <div
              className={`h-2 w-full rounded-full transition-colors ${isActive || isCompleted ? "bg-(--main-blue)" : "bg-(--step-inactive)"}`}
            />
            <span
              className={`whitespace-nowrap text-center ${isActive ? "font-semibold text-(--text-primary)" : "text-(--text-secondary)"}`}
            >
              {step.title}
            </span>
            {step.titleDesc && (
              <span
                className={`whitespace-nowrap text-center ${isActive ? "font-semibold text-(--text-primary)" : "text-(--text-secondary)"}`}
              >
                {step.titleDesc}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
};

export default AuthStepper;
