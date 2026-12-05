import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useContext } from "react";
import { RegisterContext } from "../context/RegisterContext";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";
import { useLogin } from "@/hook/useLogin";
import { UserPlus, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const validationSchema = Yup.object({
  phoneNumber: Yup.string()
    .required("شماره همراه خود را وارد کنید")
    .matches(/^09\d{9}$/, "شماره همراه معتبر نیست"),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});

const CompleteRegister = () => {
  const { registerData } = useContext(RegisterContext);
  const { mutate: LoginWithData } = useLogin({
    showToast: false,
  });

  const { mutate: RegisterData, isPending: isRegisterPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: (_, formData) => {
      LoginWithData({
        phoneOrGmail: registerData.gmail,
        password: formData.password,
        rememberMe: true,
      });
      toast.success("اکانت شما با موفقیت ساخته شد", {
        icon: toastIcon(UserPlus),
      });
    },
    onError: () => {
      toast.error("خطایی رخ داد، لطفا دوباره تلاش کنید", {
        icon: toastIcon(UserX),
      });
    },
  });

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="وارد کردن اطلاعات شخصی" />
        <AuthTitleDesc>
          <p>لطفا اطلاعات اولیه خواسته شده را وارد کنید</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ phoneNumber: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={(formData) => {
          RegisterData({
            ...registerData,
            ...formData,
          });
        }}
      >
        <Form className="flex flex-col gap-4">
          <FormField
            name="phoneNumber"
            type="tel"
            placeholder="شماره همراه خود را وارد کنید"
            label="شماره همراه"
          />
          <PasswordFormField />
          <div>
            <FormSumbitBtn
              isPending={isRegisterPending}
              buttonText="تایید"
              loadingText="در حال تایید..."
            />
          </div>
        </Form>
      </Formik>
    </section>
  );
};

export default CompleteRegister;
