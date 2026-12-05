import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormSumbitBtn from "../../components/FormBtn";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { useContext } from "react";
import { ForgotPassContext } from "../context/ForgotPassContext";
import { KeyRound, ShieldAlert } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const validationSchema = Yup.object({
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "رمز عبور و تکرار آن یکسان نیستند")
    .required("تکرار رمز عبور الزامی است"),
});

const ResetPass = () => {
  const navigateTo = useNavigate();
  const { VerifyId } = useParams();
  const { userData } = useContext(ForgotPassContext);
  const { mutate, isPending } = useMutation({
    mutationFn: resetPassword,
    onSuccess: (response) => {
      if (response.data.success) {
        localStorage.removeItem("resetPasswordEmail");
        toast.success(response?.data?.message, {
          icon: toastIcon(KeyRound),
        });
        navigateTo("/auth/login");
        localStorage.removeItem("resetPasswordEmail");
      } else {
        toast.error(response?.data?.message, {
          icon: toastIcon(ShieldAlert),
        });
      }
    },

    onError: (error) => {
      toast.error(error.response?.data?.message ?? "خطایی رخ داد", {
        icon: toastIcon(ShieldAlert),
      });
    },
  });

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="رمزعبور جدید!" />
        <AuthTitleDesc>
          <p>رمزعبور جدید خود را وارد کنید</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ password: "", confirmPassword: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) =>
          mutate({
            gmail: userData.email,
            newPassword: values.password,
            resetValue: VerifyId,
          })
        }
      >
        <Form className="flex flex-col gap-4">
          <PasswordFormField
            placeholder="رمزعبور خود را وارد کنید"
            label="رمزعبور جدید"
            name="password"
          />
          <PasswordFormField
            placeholder="تکرار رمزعبور خود را وارد کنید"
            label="تکرار رمزعبور جدید"
            name="confirmPassword"
          />
          <FormSumbitBtn
            isPending={isPending}
            buttonText="تایید رمزعبور"
            loadingText="در حال تایید..."
          />
        </Form>
      </Formik>
    </section>
  );
};

export default ResetPass;
