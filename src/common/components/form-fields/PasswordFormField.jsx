import { useState } from "react";
import FormField from "./FormField";

const PasswordFormField = ({
  placeholder = "رمزعبور خود را وارد کنید",
  label = "رمزعبور",
  name = "password",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField
      name={name}
      type={showPassword ? "text" : "password"}
      placeholder={placeholder}
      label={label}
    >
      <span
        onClick={() => setShowPassword((prev) => !prev)}
        className="material-symbols-rounded text-(--input-placeholder) hover:text-(--main-blue) text-3xl! absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-full cursor-pointer select-none hover:bg-(--main-blue)/10 duration-100"
      >
        {showPassword ? "visibility" : "visibility_off"}
      </span>
    </FormField>
  );
};
export default PasswordFormField;
