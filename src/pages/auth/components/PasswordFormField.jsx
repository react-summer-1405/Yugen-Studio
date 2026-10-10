import { useState } from "react";
import FormField from "./FormField";

const PasswordFormField = () => {
    const [showPassword, setShowPassword] = useState(false)

  return (
    <FormField
      name="password"
      type={showPassword ? "text" : "password"}
      placeholder="رمزعبور خود را وارد کنید"
      label="رمزعبور"
    >
      <span
        onClick={() => setShowPassword((prev) => !prev)}
        className="material-symbols-rounded text-[#707070] hover:text-(--main-blue) text-3xl! absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-full cursor-pointer select-none hover:bg-(--main-blue)/10 duration-100"
      >
        {showPassword ? "visibility" : "visibility_off"}
      </span>
    </FormField>
  );
};
export default PasswordFormField;
