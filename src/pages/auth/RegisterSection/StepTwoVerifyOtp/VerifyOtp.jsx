import { Form, Formik } from "formik";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthBottomContent from "../../components/AuthBottomContent";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import ResendCodeTimer from "./components/ResendCodeTimer";
import AuthBackBtn from "../../components/AuthBackBtn";
import { useContext } from "react";
import { StepContext } from "../../context/StepContext";
import { useMutation } from "@tanstack/react-query";
import {
  sendVerifyMessage,
  verifyMessage,
} from "../../../../core/services/auth/auth.service";
import { toast } from "react-toastify";
import { RegisterContext } from "../context/RegisterContext";

const validationSchema = Yup.object({
  verifyCode: Yup.string().required("وارد کردن کد تایید الزامی است"),
});

const VerifyOtp = () => {
  const { nextStep, prevStep } = useContext(StepContext);
  const { registerData } = useContext(RegisterContext);
  console.log(registerData.gmail);

  const { isPending, mutate } = useMutation({
    mutationFn: verifyMessage,
    onSuccess: (response) => {
      nextStep();
      toast.success(response.data?.message ?? "کد شما تایید شد");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
      );
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: sendVerifyMessage,
  });

  const handleResend = async () => {
    try {
      await mutateAsync({
        gmail: registerData.gmail,
      });
      toast.success("کد تایید دوباره ارسال شد");
      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message ?? "خطایی در ارسال مجدد کد رخ داد",
      );

      return false;
    }
  };

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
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
        initialValues={{ verifyCode: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate({ ...values, gmail: registerData.gmail })}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="verifyCode"
            type="text"
            placeholder="کد تایید خود را وارد کنید"
            label="کد تایید"
          />
          <ResendCodeTimer handleResend={handleResend} />
          <FormSumbitBtn
            isPending={isPending}
            buttonText="تایید"
            loadingText="در حال تایید"
          />
        </Form>
      </Formik>
      <AuthBottomContent>
        <AuthBackBtn text="بازگشت" icon={ArrowLeft} onClick={prevStep} />
      </AuthBottomContent>
    </section>
  );
};
export default VerifyOtp;
