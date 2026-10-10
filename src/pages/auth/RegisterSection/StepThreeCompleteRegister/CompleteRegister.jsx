import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthTitle from "../../components/AuthTitleGroup/AuthTitle";
import AuthTitleDesc from "../../components/AuthTitleGroup/AuthTitleDesc";
import FormField from "../../components/FormField";
import FormSumbitBtn from "../../components/FormBtn";
import { useNavigate } from "react-router-dom";
import PasswordFormField from "../../components/PasswordFormField";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("ایمیل وارد شده معتبر نیست")
    .required("وارد کردن شماره همراه الزامی است"),
  password: Yup.string().required("وارد کردن رمز عبور الزامی است"),
});

const CompleteRegister = ({ onSubmit }) => {
  const navigateTo = useNavigate();

  return (
    <section dir="rtl" className="w-full 2xl:w-3/4">
      <div className="mb-12">
        <AuthTitle text="وارد کردن اطلاعات شخصی" />
        <AuthTitleDesc>
          <p>لطفا اطلاعات اولیه خواسته شده را وارد کنید</p>
        </AuthTitleDesc>
      </div>

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <FormField
              name="email"
              type="email"
              placeholder="ایمیل خود را وارد کنید"
              label="ایمیل"
            />
            <PasswordFormField />
            <div
              onClick={() => {
                navigateTo("/auth/login");
              }}
            >
              <FormSumbitBtn sumbitHandler={isSubmitting} buttonText="تایید" />
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
};

export default CompleteRegister;
