import { Form, Formik } from "formik";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthBottomContent from "../../components/AuthBottomContent";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import ResendCodeTimer from "./components/Timer";
import AuthBackBtn from "../../components/AuthBackBtn";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";
import { useNavigate } from "react-router-dom";

const validationSchema = Yup.object({
  verifyCode: Yup.string().required("وارد کردن کد تایید الزامی است"),
});

const VerifyOtp = () => {
  const { prevStep } = useContext(StepContext);
  const navigateTo = useNavigate();

  return (
    <section dir="rtl" className="w-full lg:w-3/4 -mt-10">
      <div className="mb-12">
        <AuthTitle text="تایید کد دو مرحله‌ای!" />
        <AuthTitleDesc>
          <p>کد دومرحله‌ای به شماره همراه شما ارسال شد لطفا کد را وارد کنید</p>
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
              placeholder="کد دو مرحله‌ای خود را وارد کنید"
              label="کد دو مرحله‌ای"
            />
            <ResendCodeTimer />
            <FormSumbitBtn
              sumbitHandler={isSubmitting}
              buttonText="ورود به حساب"
            />
          </Form>
        )}
      </Formik>
      <AuthBottomContent>
        <AuthBackBtn text="بازگشت" icon={ArrowLeft} onClick={prevStep} />
      </AuthBottomContent>
    </section>
  );
};
export default VerifyOtp;
