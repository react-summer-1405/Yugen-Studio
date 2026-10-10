import { Formik, Form } from "formik";
import HomeBtn from "../../svg/HomeBtn.svg?react";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import { Link } from "react-router-dom";
import FormField from "../../components/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthNavLink from "../../components/AuthNavLink";
import AuthBottomContent from "../../components/AuthBottomContent";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";

const validationSchema = Yup.object({
  phoneNumber: Yup.string()
    .matches(/^09\d{9}$/, "شماره همراه معتبر نیست")
    .required("وارد کردن شماره همراه الزامی است"),
});

const EnterPhoneNum = () => {
  const { nextStep, setActiveStep } = useContext(StepContext);
  setActiveStep(1);

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="خوش اومدی!" />
        <AuthTitleDesc>
          <p>
            لطفا شماره همراه خود را وارد کنید تا کد تایید برای شما ارسال شود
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
              name="phoneNumber"
              type="tel"
              placeholder="شماره همراه خود را وارد کنید"
              label="شماره همراه"
            />
            <FormSumbitBtn
              sumbitHandler={isSubmitting}
              buttonText="ارسال کد تایید"
            />
          </Form>
        )}
      </Formik>
      <AuthBottomContent>
        <span
          dir="rtl"
          className="text-center text-[16px] bold text-(--text-primary) mt-5"
        >
          حساب کاربری دارید؟
          <Link
            to="/auth/login"
            className="mr-2 font-semibold text-(--main-blue) underline underline-offset-2"
          >
            ورود به حساب کاربری
          </Link>
        </span>
        <AuthNavLink text="صفحه اصلی" path="/home" icon={HomeBtn} />
      </AuthBottomContent>
    </section>
  );
};

export default EnterPhoneNum;
