import { Formik, Form } from "formik";
import HomeBtn from "../../svg/HomeBtn.svg?react";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import { Link } from "react-router-dom";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import AuthNavLink from "../../components/AuthNavLink";
import AuthBottomContent from "../../components/AuthBottomContent";
import { useContext, useEffect } from "react";
import { StepContext } from "../../context/StepContext";
import { RegisterContext } from "../context/RegisterContext";
import { useMutation } from "@tanstack/react-query";
import { sendVerifyMessage } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { toastIcon } from "@/utils/toastIcon";
import { MailCheck, MailX } from "lucide-react";

const validationSchema = Yup.object({
  gmail: Yup.string()
    .email("ایمیل وارد شده معتبر نیست")
    .required("وارد کردن ایمیل الزامی است"),
});

const EnterEmail = () => {
  const { nextStep, setActiveStep } = useContext(StepContext);
  const { setRegisterData } = useContext(RegisterContext);

  useEffect(() => {
    setActiveStep(1);
  }, [setActiveStep]);

  const { mutate, isPending } = useMutation({
    mutationFn: sendVerifyMessage,
    onSuccess: (response, formData) => {
      nextStep();

      setRegisterData((prev) => ({
        ...prev,
        gmail: formData.gmail,
      }));

      toast.success("کد تایید برای شما ارسال شد", {
        icon: toastIcon(MailCheck),
      });
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
        {
          icon: toastIcon(MailX),
        },
      );
    },
  });

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="خوش اومدی!" />
        <AuthTitleDesc>
          <p>لطفا ایمیل خود را وارد کنید تا کد تایید برای شما ارسال شود</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ gmail: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="gmail"
            type="email"
            placeholder="ایمیل خود را وارد کنید"
            label="ایمیل "
          />
          <FormSumbitBtn
            isPending={isPending}
            buttonText="ارسال کد تایید"
            loadingText="در حال ارسال..."
          />
        </Form>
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
        <AuthNavLink text="صفحه اصلی" path="/" icon={HomeBtn} />
      </AuthBottomContent>
    </section>
  );
};

export default EnterEmail;
