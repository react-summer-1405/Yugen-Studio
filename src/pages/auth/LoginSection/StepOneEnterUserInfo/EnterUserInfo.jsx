import { Formik, Form, Field } from "formik";
import HomeBtn from "../../svg/HomeBtn.svg?react";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import { Link } from "react-router-dom";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthNavLink from "../../components/AuthNavLink";
import AuthBottomContent from "../../components/AuthBottomContent";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useContext, useEffect } from "react";
import { StepContext } from "../../context/StepContext";
import { useLogin } from "@/hook/useLogin";
import { useTranslation } from "react-i18next";

const EnterUserInfo = () => {
  const { t, i18n } = useTranslation(["auth", "student"]);
  const { setActiveStep } = useContext(StepContext);
  useEffect(() => {
    setActiveStep(1);
  }, [setActiveStep]);

  const validationSchema = Yup.object({
    phoneOrGmail: Yup.string().required(t("validation.emailRequired")),
    password: Yup.string().required(t("validation.passwordRequired")),
  });

  const { mutate, isPending } = useLogin();

  return (
    <section className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text={t("login.welcomeBack")} />
        <AuthTitleDesc>
          <p>{t("login.description")}</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ phoneOrGmail: "", password: "", rememberMe: false }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="phoneOrGmail"
            type="text"
            placeholder={t("fields.emailPlaceholder")}
            label={t("fields.email")}
          />
          <PasswordFormField />
          <div className="flex items-center justify-between mt-2 text-center">
            <label
              className={`flex items-center gap-2 ${isPending ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <Field
                type="checkbox"
                name="rememberMe"
                disabled={isPending}
                className="appearance-none size-6 border rounded-lg border-(--input-border) bg-(--surface-secondary-hover) checked:bg-(--main-blue) checked:border-transparent cursor-pointer duration-50 disabled:cursor-not-allowed"
              />
              <span className="text-[16px] lg:text-[18px] bold text-(--text-primary)">
                {t("student:accounts.rememberMe")}
              </span>
            </label>

            <Link
              to="/auth/forgot-password"
              className="flex w-fit items-center gap-2 rounded-full bg-(--surface-secondary) hover:bg-(--surface-secondary-hover) duration-200 px-5 py-2.5 text-[14px] lg:text-[16px] font-semibold text-(--main-blue) cursor-pointer"
            >
              {t("login.forgotPassword")}
            </Link>
          </div>
          <FormSumbitBtn
            isPending={isPending}
            buttonText={t("student:accounts.login")}
            loadingText={t("student:accounts.loggingIn")}
          />
        </Form>
      </Formik>
      <AuthBottomContent>
        <span className="text-center text-[16px] bold text-(--text-primary) mt-5">
          {t("login.noAccount")}
          <Link
            to="/auth/register"
            className="ms-2 font-semibold text-(--main-blue) underline underline-offset-2"
          >
            {t("login.createAccount")}
          </Link>
        </span>
        <div className="hidden lg:flex">
        <AuthNavLink text={t("student:header.home")} path="/" icon={HomeBtn} />
        </div>
      </AuthBottomContent>
    </section>
  );
};

export default EnterUserInfo;
