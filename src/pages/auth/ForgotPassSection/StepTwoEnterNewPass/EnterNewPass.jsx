import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormSumbitBtn from "../../components/FormBtn";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import AuthBackBtn from "../../components/AuthBackBtn";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";

const validationSchema = Yup.object({
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "رمز عبور و تکرار آن یکسان نیستند")
    .required("تکرار رمز عبور الزامی است"),
});

const EnterNewPass = () => {
  const navigateTo = useNavigate();
  const { prevStep } = useContext(StepContext);

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="رمزعبور جدید!" />
        <AuthTitleDesc>
          <p>رمزعبور جدید خود را وارد کنید</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ password: "", confirmPassword: "" }}
        validationSchema={validationSchema}
        onSubmit={() => navigateTo("/auth/login")}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <PasswordFormField
              placeholder="رمزعبور خود را وارد کنید"
              label="رمزعبور جدید"
              name="password"
            />
            <PasswordFormField
              placeholder="تکرار رمزعبور خود را وارد کنید"
              label="تکرار رمزعبور جدید"
              name="confirmPassword"
            />
            <FormSumbitBtn
              sumbitHandler={isSubmitting}
              buttonText="تایید رمزعبور"
            />
          </Form>
        )}
      </Formik>
      <AuthBackBtn text="بازگشت" icon={ArrowLeft} onClick={prevStep} />
    </section>
  );
};

export default EnterNewPass;
