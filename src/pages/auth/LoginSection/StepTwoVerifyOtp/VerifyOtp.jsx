import { Form, Formik } from "formik";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthBottomContent from "../../components/AuthBottomContent";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import ResendCodeTimer from "../../components/ResendCodeTimer";
import AuthBackBtn from "../../components/AuthBackBtn";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const VerifyOtp = () => {
  const { t } = useTranslation(["auth", "common", "student"]);

  const { prevStep } = useContext(StepContext);
  const navigateTo = useNavigate();

  const validationSchema = Yup.object({
    verifyCode: Yup.string().required(t("validation.codeRequired")),
  });

  return (
    <section className="w-full lg:w-3/4 -mt-10">
      <div className="mb-12">
        <AuthTitle text={t("twoFactor.title")} />
        <AuthTitleDesc>
          <p>{t("twoFactor.description")}</p>
        </AuthTitleDesc>
      </div>
      <Formik
        initialValues={{ verifyCode: "" }}
        validationSchema={validationSchema}
        onSubmit={() => navigateTo("/")}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <FormField
              name="verifyCode"
              type="text"
              placeholder={t("twoFactor.codePlaceholder")}
              label={t("twoFactor.code")}
            />
            <ResendCodeTimer />
            <FormSumbitBtn
              sumbitHandler={isSubmitting}
              buttonText={t("student:accounts.login")}
            />
          </Form>
        )}
      </Formik>
      <AuthBottomContent>
        <AuthBackBtn
          text={t("common:buttons.back")}
          icon={ArrowLeft}
          onClick={prevStep}
        />
      </AuthBottomContent>
    </section>
  );
};
export default VerifyOtp;
