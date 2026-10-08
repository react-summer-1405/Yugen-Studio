const AuthStepper = ({ steps, activeStep }) => {
  return (
    <ol dir="rtl" className="flex w-full gap-4">
      {steps.map((step, index) => {
        const isActive = index === activeStep;

        return (
          <li key={step.title} className="flex flex-1 flex-col gap-2">
            <div
              className={`h-2 w-full rounded-full transition-colors ${isActive ? "bg-(--main-blue)" : "bg-gray-200"}`}
            />

            <span
              className={`whitespace-nowrap text-center ${isActive ? "font-semibold text-(--text-primary)" : "text-[#707070]"}`}
            >
              {step.title}
            </span>
          </li>
        );
      })}
    </ol>
  );
};

export default AuthStepper;
