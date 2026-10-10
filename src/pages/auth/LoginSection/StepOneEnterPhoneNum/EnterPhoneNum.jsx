import { Formik, Form, Field } from "formik";
import HomeBtn from "./svg/HomeBtn.svg?react";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import { Link } from "react-router-dom";
import FormField from "../../components/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthNavLink from "../../components/AuthNavLink";
import AuthBottomContent from "../../components/AuthBottomContent";
import PasswordFormField from "../../components/PasswordFormField";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";

const validationSchema = Yup.object({
  phoneNumber: Yup.string().required("وارد کردن شماره همراه الزامی است"),
});

const EnterPhoneNum = ({ onSubmit }) => {
  const { nextStep, setActiveStep } = useContext(StepContext);
  console.log(nextStep);
  setActiveStep(1);
  return (
    <section dir="rtl" className="w-3/4">
      <div className="mb-12">
        <AuthTitle text="خوش برگشتی! " />
        <AuthTitleDesc>
          <p>
            لطفا شماره همراه یا ایمیل و رمزعبور خود را برای ورود به حساب کاربری
            را وارد کنید
          </p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ phoneOrGmail: "", rememberMe: false }}
        validationSchema={validationSchema}
        onSubmit={() => nextStep()}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <FormField
              name="phoneOrGmail"
              type="text"
              placeholder="شماره همراه یا ایمیل خود را وارد کنید"
              label="شماره همراه یا ایمیل"
            />
            <PasswordFormField />
            <div className="flex items-center justify-between mt-2">
              <label className="flex cursor-pointer items-center gap-2">
                <Field
                  type="checkbox"
                  name="rememberMe"
                  className="appearance-none size-6 border rounded-lg border-[#DADADA] bg-[#F1F1F1] checked:bg-(--main-blue) checked:border-transparent cursor-pointer duration-50"
                />
                <span className="text-[18px] bold text-(--text-primary)">
                  مرا به خاطر بسپار
                </span>
              </label>

              <Link
                to="/auth/forgot-password"
                className="flex w-fit items-center gap-2 rounded-full bg-[#F7F7F7] hover:bg-[#F1F1F1] duration-200 px-5 py-2.5 text-[16px] font-semibold text-(--main-blue) cursor-pointer"
              >
                رمزعبور را فراموش کردید؟
              </Link>
            </div>
            <FormSumbitBtn
              sumbitHandler={isSubmitting}
              buttonText="ورود به حساب"
            />
          </Form>
        )}
      </Formik>
      <AuthBottomContent>
        <span
          dir="rtl"
          className="text-center text-[16px] bold text-(--text-primary) mt-5"
        >
          حساب کاربری ندارید؟
          <Link
            to="/auth/register"
            className="mr-2 font-semibold text-(--main-blue) underline underline-offset-2"
          >
            ایجاد حساب کاربری
          </Link>
        </span>
        <AuthNavLink text="صفحه اصلی" path="/home" icon={HomeBtn} />
      </AuthBottomContent>
    </section>
  );
};

export default EnterPhoneNum;
