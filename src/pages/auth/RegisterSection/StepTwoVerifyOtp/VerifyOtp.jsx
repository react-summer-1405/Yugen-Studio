import { Form, Formik, useFormikContext } from "formik";
// import FormField from "../../../../common/components/form-fields/FormField";
import AuthBottomContent from "../../components/AuthBottomContent";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import ResendCodeTimer from "./components/ResendCodeTimer";
import AuthBackBtn from "../../components/AuthBackBtn";
import { useContext, useEffect, useRef, useState } from "react";
import { StepContext } from "../../context/StepContext";
import { useMutation } from "@tanstack/react-query";
import {
  sendVerifyMessage,
  verifyMessage,
} from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { RegisterContext } from "../context/RegisterContext";
import OtpInput from "@/components/ui/otp-input";
import { ShieldCheck, ShieldAlert, MailCheck, MailX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const validationSchema = Yup.object({
  verifyCode: Yup.string()
    .required("وارد کردن کد تایید الزامی است")
    .length(6, "کد تایید باید ۶ رقم باشد"),
});

const AutoSubmitOtp = () => {
  const { values, submitForm } = useFormikContext();

  useEffect(() => {
    if (values.verifyCode.length === 6) {
      submitForm();
    }
  }, [values.verifyCode, submitForm]);

  return null;
};

const VerifyOtp = () => {
  const { nextStep, prevStep } = useContext(StepContext);
  const { registerData } = useContext(RegisterContext);
  const [otpStatus, setOtpStatus] = useState("idle");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const { isPending, mutateAsync: VerifyMessageAsync } = useMutation({
    mutationFn: verifyMessage,
    onSuccess: (response) => {
      if (response.data.success) {
        setOtpStatus("success");
        toast.success(response.data?.message ?? "کد شما تایید شد", {
          icon: toastIcon(ShieldCheck),
        });
        timerRef.current = setTimeout(() => {
          nextStep();
        }, 1500);
      } else {
        setOtpStatus("error");
        toast.error(
          response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
          {
            icon: toastIcon(ShieldAlert),
          },
        );
      }
    },
    onError: (error) => {
      setOtpStatus("error");
      toast.error(
        error.response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
        {
          icon: toastIcon(ShieldAlert),
        },
      );
    },
  });

  const { mutateAsync: SendVerifyMessageAsync } = useMutation({
    mutationFn: sendVerifyMessage,
  });

  const handleResend = async () => {
    try {
      await SendVerifyMessageAsync({
        gmail: registerData.gmail,
      });
      toast.success("کد تایید دوباره ارسال شد", {
        icon: toastIcon(MailCheck),
      });
      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message ?? "خطایی در ارسال مجدد کد رخ داد",
        {
          icon: toastIcon(MailX),
        },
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
            لطفا کد ارسال شده به ایمیل
            <span className="mx-1 text-(--main-blue) font-semibold">
              {registerData.gmail}
            </span>
            را وارد کنید
          </p>
        </AuthTitleDesc>
      </div>
      <Formik
        initialValues={{ verifyCode: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          try {
            await VerifyMessageAsync({ ...values, gmail: registerData.gmail });
          } catch {
            return;
          }
        }}
      >
        {({ setFieldValue, setFieldTouched, touched, errors }) => (
          <Form className="flex flex-col gap-4">
            <span className="text-(--text-primary)">کد تایید</span>
            <OtpInput
              length={6}
              size="lg"
              type="numbers"
              dir="ltr"
              className="justify-center"
              slotClassName="max-sm:size-13` bg-(--filter-inputs) dark:bg-(--filter-inputs)"
              status={otpStatus}
              disabled={isPending || otpStatus === "success"}
              onChange={(code) => {
                setFieldValue("verifyCode", code);
                setOtpStatus("idle");
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setFieldTouched("verifyCode", true);
                }
              }}
            />
            {touched.verifyCode && errors.verifyCode && (
              <p className="text-sm text-red-500">{errors.verifyCode}</p>
            )}
            {/* <FormField
              name="verifyCode"
              type="text"
              placeholder="کد تایید خود را وارد کنید"
              label="کد تایید"
            /> */}
            <ResendCodeTimer handleResend={handleResend} />
            <AutoSubmitOtp />
            {/* <FormSumbitBtn
              isPending={isPending}
              buttonText="تایید"
              loadingText="در حال تایید"
            /> */}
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
