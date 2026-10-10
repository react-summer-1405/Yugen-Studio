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
import AuthBackBtn from "../../components/AuthBackBtn";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";

const validationSchema = Yup.object({
  verifyCode: Yup.string().required("وارد کردن کد تایید الزامی است"),
});

const VerifyOtp = ({ onSubmit }) => {
  const { nextStep, prevStep } = useContext(StepContext);

  return (
    <section dir="rtl" className="w-3/4">
      <div className="mb-12">
        <AuthTitle text="تایید کد ارسال شده" />
        <AuthTitleDesc>
          <p>
            لطفا کد ارسال شده به شماره همراه
            <span className="mx-1 text-(--main-blue) font-semibold">
              09381235486
            </span>
            را وارد کنید
          </p>
        </AuthTitleDesc>
      </div>
      <Formik
        initialValues={{ phoneNumber: "" }}
        validationSchema={validationSchema}
        onSubmit={() => nextStep()}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <FormField
              name="verifyCode"
              type="text"
              placeholder="کد تایید خود را وارد کنید"
              label="کد تایید"
            />
            <ResendCodeTimer />
            <FormSumbitBtn sumbitHandler={isSubmitting} buttonText="تایید" />
          </Form>
        )}
      </Formik>
      <AuthBottomContent>
        <div className="text-center text-[16px] text-(--text-primary) mt-5">
          <AuthBackBtn text="بازگشت" icon={ArrowLeft} onClick={prevStep} />
        </div>
      </AuthBottomContent>
    </section>
  );
};
export default VerifyOtp;
