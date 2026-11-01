import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormField from "../../../../common/components/form-fields/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import { useNavigate } from "react-router-dom";
import PasswordFormField from "../../../../common/components/form-fields/PasswordFormField";
import { useContext } from "react";
import { RegisterContext } from "../context/RegisterContext";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../../../core/services/auth/auth.service";
import { toast } from "@/components/ui/toast";

const validationSchema = Yup.object({
  phoneNumber: Yup.string().required("وارد کردن شماره همراه الزامی است"),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});

const CompleteRegister = () => {
  const navigateTo = useNavigate();

  const { registerData } = useContext(RegisterContext);

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: (response) => {
      navigateTo("/auth/login");
      toast.success(response.data?.message ?? "اکانت شما با موفقیت ساخته شد");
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
        <AuthTitle text="وارد کردن اطلاعات شخصی" />
        <AuthTitleDesc>
          <p>لطفا اطلاعات اولیه خواسته شده را وارد کنید</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ phoneNumber: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={(formData) => {
          mutate({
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
              isPending={isPending}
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
