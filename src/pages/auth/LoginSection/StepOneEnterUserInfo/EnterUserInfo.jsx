import { Formik, Form, Field } from "formik";
import HomeBtn from "../../svg/HomeBtn.svg?react";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthNavLink from "../../components/AuthNavLink";
import AuthBottomContent from "../../components/AuthBottomContent";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useContext, useEffect } from "react";
import { StepContext } from "../../context/StepContext";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { useDispatch } from "react-redux";
import { setToken, setUserId } from "../../../../core/store/slices/authSlice";
import { removeItemFromStorages } from "../../../../utils/removeItemFromStorages";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string().required(
    "وارد کردن شماره همراه یا ایمیل الزامی است",
  ),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});

const EnterUserInfo = () => {
  const { setActiveStep } = useContext(StepContext);
  useEffect(() => {
    setActiveStep(1);
  }, [setActiveStep]);

  const dispatch = useDispatch();

  const navigateToPath = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: (response, formData) => {
      const token = response?.data?.token;
      const userId = response?.data?.id;

      removeItemFromStorages("token");
      removeItemFromStorages("userId");

      const storage = formData.rememberMe ? localStorage : sessionStorage;
      storage.setItem("token", token);
      storage.setItem("userId", String(userId));

      dispatch(setToken(token));
      dispatch(setUserId(userId));

      // nextStep(); will add after knowing how the 2fa api check works
      navigateToPath("/");
      toast.success(response?.data?.message);
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
      );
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
        <Form className="flex flex-col gap-4">
          <FormField
            name="phoneOrGmail"
            type="text"
            placeholder="شماره همراه یا ایمیل خود را وارد کنید"
            label="شماره همراه یا ایمیل"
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
            isPending={isPending}
            buttonText="ورود به حساب"
            loadingText="در حال ورود..."
          />
        </Form>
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
