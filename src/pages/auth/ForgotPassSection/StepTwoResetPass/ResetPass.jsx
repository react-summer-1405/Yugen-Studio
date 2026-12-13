import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormSumbitBtn from "../../components/FormBtn";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { useContext } from "react";
import { ForgotPassContext } from "../context/ForgotPassContext";
import { KeyRound, ShieldAlert } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const ResetPass = () => {
  const { t } = useTranslation(["auth", "common"]);

  const validationSchema = Yup.object({
    password: Yup.string().required(t("validation.passwordRequired")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], t("validation.passwordsMismatch"))
      .required(t("validation.confirmPasswordRequired")),
  });

  const navigateTo = useNavigate();
  const { VerifyId } = useParams();
  const { userData } = useContext(ForgotPassContext);
  const { mutate, isPending } = useMutation({
    mutationFn: resetPassword,
    onSuccess: (response) => {
      if (response.data.success) {
        localStorage.removeItem("resetPasswordEmail");
        toast.success(response?.data?.message, {
          icon: toastIcon(KeyRound),
        });
        navigateTo("/auth/login");
      } else {
        toast.error(response?.data?.message ?? t("common:errors.error"), {
          icon: toastIcon(ShieldAlert),
        });
      }
    },

    onError: (error) => {
      toast.error(error.response?.data?.message ?? t("common:errors.error"), {
        icon: toastIcon(ShieldAlert),
      });
    },
  });

  return (
    <section className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text={t("resetPassword.title")} />
        <AuthTitleDesc>
          <p>{t("resetPassword.description")}</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ password: "", confirmPassword: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) =>
          mutate({
            gmail: userData.email,
            newPassword: values.password,
            resetValue: VerifyId,
          })
        }
      >
        <Form className="flex flex-col gap-4">
          <PasswordFormField
            placeholder={t("fields.passwordPlaceholder")}
            label={t("resetPassword.newPassword")}
            name="password"
          />
          <PasswordFormField
            placeholder={t("resetPassword.confirmPasswordPlaceholder")}
            label={t("resetPassword.confirmNewPassword")}
            name="confirmPassword"
          />
          <FormSumbitBtn
            isPending={isPending}
            buttonText={t("resetPassword.confirmPassword")}
            loadingText={t("resetPassword.confirming")}
          />
        </Form>
      </Formik>
    </section>
  );
};

export default ResetPass;
