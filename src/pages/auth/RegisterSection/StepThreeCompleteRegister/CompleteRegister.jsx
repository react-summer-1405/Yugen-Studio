import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useContext } from "react";
import { RegisterContext } from "../context/RegisterContext";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { useLogin } from "@/hook/useLogin";
import { UserPlus, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const CompleteRegister = () => {
  const { t } = useTranslation(["auth", "common"]);

  const { registerData } = useContext(RegisterContext);
  const { mutate: LoginWithData } = useLogin({
    showToast: false,
  });

  const validationSchema = Yup.object({
    phoneNumber: Yup.string()
      .required(t("validation.phonePlaceholder"))
      .matches(/^09\d{9}$/, t("validation.invalidPhone")),

    password: Yup.string().required(t("validation.passwordRequired")),
  });

  const { mutate: RegisterData, isPending: isRegisterPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: (_, formData) => {
      LoginWithData({
        phoneOrGmail: registerData.gmail,
        password: formData.password,
        rememberMe: true,
      });
      toast.success(t("register.complete.accountCreated"), {
        icon: toastIcon(UserPlus),
      });
    },
    onError: () => {
      toast.error(t("common:errors.genericError"), {
        icon: toastIcon(UserX),
      });
    },
  });

  return (
    <section className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text={t("register.steps.personalInfo")} />
        <AuthTitleDesc>
          <p>{t("register.complete.description")}</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ phoneNumber: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={(formData) => {
          RegisterData({
            ...registerData,
            ...formData,
          });
        }}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="phoneNumber"
            type="tel"
            placeholder={t("validation.phonePlaceholder")}
            label={t("register.complete.phone")}
          />
          <PasswordFormField />
          <div>
            <FormSumbitBtn
              isPending={isRegisterPending}
              buttonText={t("common:buttons.confirm")}
              loadingText={t("resetPassword.confirming")}
            />
          </div>
        </Form>
      </Formik>
    </section>
  );
};

export default CompleteRegister;
