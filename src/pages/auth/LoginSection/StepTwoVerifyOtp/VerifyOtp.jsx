import { Form, Formik } from "formik";
import FormField from "../../components/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthBottomContent from "../../components/AuthBottomContent";
import AuthNavLink from "../../components/AuthNavLink";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import ArrowLeft from "./svg/arrowLeft.svg?react";
import ResendCodeTimer from "./components/Timer";

const validationSchema = Yup.object({
  verifyCode: Yup.string().required("وارد کردن کد تایید الزامی است"),
});

const VerifyOtp = ({ onSubmit }) => {
  return (
    <section dir="rtl" className="w-3/4">
      <div className="mb-12">
        <AuthTitle text="تایید کد دو مرحله‌ای!" />
        <AuthTitleDesc>
          <p>کد دومرحله‌ای به شماره همراه شما ارسال شد لطفا کد را وارد کنید</p>
        </AuthTitleDesc>
      </div>
      <Formik
        initialValues={{ phoneNumber: "" }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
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
            <FormSumbitBtn sumbitHandler={isSubmitting} buttonText="ورود به حساب" />
          </Form>
        )}
      </Formik>
      <AuthBottomContent>
        <div className="text-center text-[16px] text-(--text-primary) mt-5">
          <AuthNavLink text="بازگشت" path="/home" icon={ArrowLeft} />
        </div>
      </AuthBottomContent>
    </section>
  );
};
export default VerifyOtp;
