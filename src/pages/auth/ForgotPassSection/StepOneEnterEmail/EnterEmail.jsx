import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthBackBtn from "../../components/AuthBackBtn";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../../../../core/services/auth/auth.service";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("ایمیل وارد شده معتبر نیست")
    .required("وارد کردن ایمیل الزامی است"),
});

const EnterEmail = () => {
  const navigateTo = useNavigate();
  const { nextStep } = useContext(StepContext);

  const { mutate, isPending } = useMutation({
    mutationFn: forgotPassword,
    onSuccess: (response) => {
      nextStep();
      toast.success(
        response?.data?.message || "صفحه تغییر رمزعبور برای شما ارسال شد",
      );
    },
    onError: (error) => {
      toast.error(error?.data?.message);
    },
  });

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="فراموشی رمزعبور!" />
        <AuthTitleDesc>
          <p>
            اگر رمزعبور خود را فراموش کرده‌اید ایمیل خود را وارد کنید تا لینک
            صفحه تغییر رمزعبور برای شما ارسال شود
          </p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ email: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="email"
            type="email"
            placeholder="ایمیل خود را وارد کنید"
            label="ایمیل"
          />
          <FormSumbitBtn sumbitHandler={isPending} buttonText="ارسال لینک" />
        </Form>
      </Formik>
      <AuthBackBtn
        text="بازگشت"
        icon={ArrowLeft}
        onClick={() => navigateTo("/auth/login")}
      />
    </section>
  );
};

export default EnterEmail;
