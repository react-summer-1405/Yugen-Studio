import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthBackBtn from "../../components/AuthBackBtn";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { sendForgotPassMessage } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { MailCheck, MailX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const EnterEmail = () => {
  const { t } = useTranslation(["auth", "common"]);
  const navigateTo = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t("validation.invalidEmail"))
      .required(t("validation.emailRequired")),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: sendForgotPassMessage,

    onSuccess: (response, formData) => {
      localStorage.setItem("resetPasswordEmail", formData?.email);
      toast.success(
        response?.data?.message || t("forgotPassword.resetLinkSent"),
        {
          icon: toastIcon(MailCheck),
        },
      );
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ?? t("common:errors.genericError"),
        {
          icon: toastIcon(MailX),
        },
      );
    },
  });

  return (
    <section className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text={t("forgotPassword.title")} />
        <AuthTitleDesc>
          <p>{t("forgotPassword.description")}</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ email: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="email"
            type="email"
            placeholder={t("fields.emailPlaceholder")}
            label={t("fields.email")}
          />
          <FormSumbitBtn
            isPending={isPending}
            buttonText={t("forgotPassword.sendLink")}
            loadingText={t("forgotPassword.sending")}
          />
        </Form>
      </Formik>
      <AuthBackBtn
        text={t("common:buttons.back")}
        icon={ArrowLeft}
        onClick={() => navigateTo("/auth/login")}
      />
    </section>
  );
};

export default EnterEmail;
