import { useState } from "react";
import FormField from "./FormField";
import EyeOff from "../../svg/passwordHide.svg?react";
import EyeOn from "../../svg/passwordShow.svg?react";

const PasswordFormField = ({
  placeholder = "رمزعبور خود را وارد کنید",
  label = "رمزعبور",
  name = "password",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <FormField
        name={name}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        label={label}
      >
        <span
          onClick={() => setShowPassword((prev) => !prev)}
          className="material-symbols-rounded text-(--input-placeholder) hover:text-(--main-blue) text-3xl! absolute left-4 top-1/2 -translate-y-1/2 p-1 rounded-full cursor-pointer select-none hover:bg-(--main-blue)/10 transition-all"
        >
          {showPassword ? (
            <EyeOff className="size-6" />
          ) : (
            <EyeOn className="size-6" />
          )}
        </span>
      </FormField>
    </>
  );
};
export default PasswordFormField;
