import { Formik, Form, Field } from "formik";
import HomeBtn from "../../svg/HomeBtn.svg?react";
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
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../../../core/services/auth/auth.service";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string().required("وارد کردن شماره همراه الزامی است"),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});

const EnterUserInfo = () => {
  const { nextStep, setActiveStep } = useContext(StepContext);
  setActiveStep(1);

  const {
    mutate,
    isPending,
    // isError,
    // error,
    // data
  } = useMutation({
    mutationFn: loginUser,
    onSuccess: (response) => {
      console.log(response);
    },

    onError: (error) => {
      console.log(error.response?.data?.message);
    },
  });

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="خوش برگشتی!" />
        <AuthTitleDesc>
          <p>
            لطفا شماره همراه یا ایمیل و رمزعبور خود را برای ورود به حساب کاربری
            را وارد کنید
          </p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ phoneOrGmail: "", password: "", rememberMe: false }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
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
            <div className="flex items-center justify-between mt-2 text-center">
              <label className="flex cursor-pointer items-center gap-2">
                <Field
                  type="checkbox"
                  name="rememberMe"
                  className="appearance-none size-6 border rounded-lg border-(--input-border) bg-(--surface-secondary-hover) checked:bg-(--main-blue) checked:border-transparent cursor-pointer duration-50"
                />
                <span className="text-[16px] lg:text-[18px] bold text-(--text-primary)">
                  مرا به خاطر بسپار
                </span>
              </label>

              <Link
                to="/auth/forgot-password"
                className="flex w-fit items-center gap-2 rounded-full bg-(--surface-secondary) hover:bg-(--surface-secondary-hover) duration-200 px-5 py-2.5 text-[14px] lg:text-[16px] font-semibold text-(--main-blue) cursor-pointer"
              >
                رمزعبور را فراموش کردید؟
              </Link>
            </div>
            <FormSumbitBtn
              sumbitHandler={isPending}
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
        <div className="hidden lg:flex">
          <AuthNavLink text="صفحه اصلی" path="/" icon={HomeBtn} />
        </div>
      </AuthBottomContent>
    </section>
  );
};

export default EnterUserInfo;
