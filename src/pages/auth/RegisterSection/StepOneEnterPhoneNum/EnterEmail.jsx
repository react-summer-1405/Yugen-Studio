import { Formik, Form } from "formik";
import HomeBtn from "../../svg/HomeBtn.svg?react";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import { Link } from "react-router-dom";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthNavLink from "../../components/AuthNavLink";
import AuthBottomContent from "../../components/AuthBottomContent";
import { useContext, useEffect } from "react";
import { StepContext } from "../../context/StepContext";
import { RegisterContext } from "../context/RegisterContext";
import { useMutation } from "@tanstack/react-query";
import { sendVerifyMessage } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { toastIcon } from "@/utils/toastIcon";
import { MailCheck, MailX } from "lucide-react";
import { useTranslation } from "react-i18next";

const EnterEmail = () => {
  const { t } = useTranslation(["auth", "common", "student"]);

  const { nextStep, setActiveStep } = useContext(StepContext);
  const { setRegisterData } = useContext(RegisterContext);

  const validationSchema = Yup.object({
    gmail: Yup.string()
      .email(t("validation.invalidEmail"))
      .required(t("validation.emailRequired")),
  });

  useEffect(() => {
    setActiveStep(1);
  }, [setActiveStep]);

  const { mutate, isPending } = useMutation({
    mutationFn: sendVerifyMessage,
    onSuccess: (response, formData) => {
      nextStep();

      setRegisterData((prev) => ({
        ...prev,
        gmail: formData.gmail,
      }));

      toast.success(t("otp.codeSent"), {
        icon: toastIcon(MailCheck),
      });
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? t("common:errors.genericError"),
        {
          icon: toastIcon(MailX),
        },
      );
    },
  });

  return (
    <section className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text={t("register.emailStep.welcome")} />
        <AuthTitleDesc>
          <p>{t("register.emailStep.description")}</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ gmail: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="gmail"
            type="email"
            placeholder={t("fields.emailPlaceholder")}
            label={t("fields.email")}
          />
          <FormSumbitBtn
            isPending={isPending}
            buttonText={t("register.emailStep.sendCode")}
            loadingText={t("forgotPassword.sending")}
          />
        </Form>
      </Formik>
      <AuthBottomContent>
        <span className="text-center text-[16px] bold text-(--text-primary) mt-5">
          {t("register.emailStep.hasAccount")}
          <Link
            to="/auth/login"
            className="ms-2 font-semibold text-(--main-blue) underline underline-offset-2"
          >
            {t("login.title")}
          </Link>
        </span>
        <AuthNavLink text={t("student:header.home")} path="/" icon={HomeBtn} />
      </AuthBottomContent>
    </section>
  );
};

export default EnterEmail;
