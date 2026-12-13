import { useState } from "react";
import { useTranslation } from "react-i18next";
import FormField from "./FormField";
import EyeOff from "../../svg/passwordHide.svg?react";
import EyeOn from "../../svg/passwordShow.svg?react";

const PasswordFormField = ({ placeholder, label, name = "password" }) => {
  const { t } = useTranslation("auth");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField
      name={name}
      type={showPassword ? "text" : "password"}
      placeholder={placeholder ?? t("fields.passwordPlaceholder")}
      label={label ?? t("fields.password")}
      addClass="pe-14"
    >
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        className="text-(--input-placeholder) hover:text-(--main-blue) absolute inset-e-4 top-1/2 -translate-y-1/2 p-1 rounded-full cursor-pointer select-none hover:bg-(--main-blue)/10 transition-all"
      >
        {showPassword ? (
          <EyeOff className="size-6" />
        ) : (
          <EyeOn className="size-6" />
        )}
      </button>
    </FormField>
  );
};

export default PasswordFormField;
