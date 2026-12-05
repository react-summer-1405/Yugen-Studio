import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import FormField from "@/common/components/form-fields/FormField";
import PasswordFormField from "@/common/components/form-fields/PasswordFormField";
import FormSubmitBtn from "@/pages/auth/components/FormBtn";
import { useAddAccount } from "@/hook/multi-account/useAddAccount";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string().required(
    "وارد کردن شماره همراه یا ایمیل الزامی است",
  ),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});

const AddAccountForm = ({ onBack }) => {
  const { mutate, isPending } = useAddAccount();
  return (
    <Formik
      initialValues={{
        phoneOrGmail: "",
        password: "",
        rememberMe: false,
      }}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) =>
        mutate(values, {
          onSuccess: () => onBack(),
          onSettled: () => setSubmitting(false),
        })
      }
    >
      <Form className="flex flex-col flex-1 gap-4">
        <button
          type="button"
          onClick={onBack}
          disabled={isPending}
          className=" cursor-pointer flex items-center gap-2 text-sm text-(--text-secondary) hover:gap-3 transition-all hover:text-(--main-blue) disabled:cursor-not-allowed"
        >
          <span className="block -mt-2 rotate-180">➜</span>
          بازگشت به حساب‌های کاربری
        </button>
        <FormField
          name="phoneOrGmail"
          type="text"
          placeholder="شماره همراه یا ایمیل خود را وارد کنید"
          label="شماره همراه یا ایمیل"
        />
        <PasswordFormField />
        <label
          className={`flex items-center gap-2 ${
            isPending ? "cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          <Field
            type="checkbox"
            name="rememberMe"
            disabled={isPending}
            className="appearance-none size-6 border rounded-lg border-(--input-border) bg-(--surface-secondary-hover) checked:bg-(--main-blue) checked:border-transparent cursor-pointer duration-50 disabled:cursor-not-allowed"
          />
          <span className="text-base bold text-(--text-primary)">
            مرا به خاطر بسپار
          </span>
        </label>
        <div className="flex flex-col gap-3 mt-auto">
          <FormSubmitBtn
            isPending={isPending}
            buttonText="اضافه کردن حساب"
            loadingText="در حال اضافه کردن حساب..."
          />
        </div>
      </Form>
    </Formik>
  );
};
export default AddAccountForm;
