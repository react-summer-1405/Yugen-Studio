import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
// import EyeIcon from "../svg/eye.svg?react";
import * as Yup from "yup";

const validationSchema = Yup.object({
  phoneNumber: Yup.string()
    .matches(/^09\d{9}$/, "شماره همراه معتبر نیست")
    .required("وارد کردن شماره همراه الزامی است"),
});

const EnterPhoneNum = ({ onSubmit }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section dir="rtl" className="w-full">
      <div className="mb-12">
        <h1 className="text-[28px] bold text-(--text-primary)">
          وارد کردن اطلاعات شخصی
        </h1>
        <p className="mt-2 text-[16px] text-[#707070]">
          لطفا اطلاعات اولیه خواسته شده را وارد کنید
        </p>
      </div>

      <Formik
        initialValues={{ phoneNumber: "" }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="phoneNumber"
                className="mb-2 block text-[14px] font-semibold text-(--text-primary)"
              >
                ایمیل
              </label>

              <Field
                dir="rtl"
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="شماره همراه خود را وارد کنید"
                className="h-11 w-full rounded-full border border-[#DADADA] bg-transparent px-5 text-[14px] text-(--text-primary) outline-none transition-colors placeholder:text-[#909090] focus:border-(--main-blue)"
              />

              <ErrorMessage
                name="phoneNumber"
                component="p"
                className="mt-1 px-3 text-[12px] text-red-500"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[14px] font-semibold text-(--text-primary)"
              >
                رمزعبور
              </label>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707070]"
                  aria-label={
                    showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                  }
                >
                  {/* <EyeIcon className="h-5 w-5" /> */}
                </button>
              </div>

              <ErrorMessage
                name="password"
                component="p"
                className="mt-1 px-3 text-[12px] text-red-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 h-11 w-full rounded-full bg-(--main-blue) font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              تایید
            </button>
          </Form>
        )}
      </Formik>
    </section>
  );
};

export default EnterPhoneNum;
