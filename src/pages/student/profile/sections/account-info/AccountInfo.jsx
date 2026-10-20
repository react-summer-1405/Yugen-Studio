import { ErrorMessage, Field, Form, Formik } from "formik";
import FormField from "../../../../../common/components/form-fields/FormField";
import SubmitBtn from "../../../components/SubmitBtn";
import * as Yup from "yup";
import BirthDateField from "../../../../../common/components/BirthDateField";
import { useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateUser } from "../../../../../core/services/user/user.service";

const validationSchema = Yup.object({
  fName: Yup.string()
    .trim()
    .required("نام خود را وارد کنید")
    .min(3, "نام باید حداقل 3 کاراکتر باشد")
    .max(50, "نام نمی‌تواند بیشتر از 50 کاراکتر باشد"),

  lName: Yup.string()
    .trim()
    .required("نام خانوادگی خود را وارد کنید")
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام خانوادگی نمی‌تواند بیشتر از 50 کاراکتر باشد"),

  userAbout: Yup.string().max(
    1050,
    "متن درباره من نمی‌تواند بیشتر از 1050 کاراکتر باشد"
  ),

  phoneNumber: Yup.string()
    .required("شماره همراه خود را وارد کنید")
    .matches(/^09\d{9}$/, "شماره همراه معتبر نیست"),

  nationalCode: Yup.string().matches(/^\d{10}$/, {
    message: "کد ملی باید 10 رقم باشد",
    excludeEmptyString: true,
  }),

  birthDay: Yup.date().nullable().max(new Date(), "تاریخ وارد شده معتبر نیست"),

  gender: Yup.boolean()
    .typeError("جنسیت معتبر نیست")
    .required("جنسیت خود را انتخاب کنید"),

  gmail: Yup.string()
    .required("ایمیل خود را وارد کنید")
    .trim()
    .email("ایمیل واردشده معتبر نیست"),

  homeAdderess: Yup.string()
    .trim()
    .max(250, "آدرس نمی‌تواند بیشتر از 250 کاراکتر باشد"),
});

const AccountInfo = () => {
  const userId = useSelector((state) => state.auth.userId);

  const { mutateAsync, isError, isPending, error } = useMutation({
    mutationFn: updateUser,
  });

  return (
    <Formik
      initialValues={{
        id: userId,
        fName: "",
        lName: "",
        userAbout: "",
        phoneNumber: null,
        nationalCode: "",
        birthDay: null,
        gender: null,
        gmail: null,
        homeAdderess: "",
        active: true,
        isDelete: false,
        isTecher: true,
        isStudent: true,
        recoveryEmail: null,
        twoStepAuth: false,
        currentPictureAddress: "",
        linkdinProfile: "",
        telegramLink: "",
        receiveMessageEvent: false,
        latitude: "",
        longitude: "",
        insertDate: "",
        roles: [
          {
            roleName: "student",
          }
        ],
      }}
      onSubmit={async (value) => {
        if (!userId) {
          toast.error("شناسه کاربر یافت نشد");
          return;
        }

        const data = {
          ...value,
          gender: value.gender === "true",
        };
        console.log("all values :", data);

        try {
          const response = await mutateAsync(data);
          console.log("Update response:", response.data);
          toast.success("اطلاعات با موفقیت ویرایش شد");
        } catch (error) {
          console.log(error);
          toast.error(
            error.response?.data?.message || "ویرایش اطلاعات ناموفق بود"
          );
        }
      }}
      validationSchema={validationSchema}
    >
      <Form>
        <section className="w-full xl:w-[70%] max-w-300 grid grid-cols-12 gap-4 sm:gap-7">
          <div className="col-span-full sm:col-span-6">
            <FormField
              name={"fName"}
              placeholder={"نام خود را وارد کنید"}
              label={"نام"}
            />
          </div>
          <div className="col-span-full sm:col-span-6">
            <FormField
              name={"lName"}
              placeholder={"نام خانوادگی خود را وارد کنید"}
              label={"نام خانوادگی"}
            />
          </div>
          <div className="col-span-full">
            <FormField
              name={"userAbout"}
              placeholder={"متن درباره خود را وارد کنید"}
              label={"درباره من"}
              as="textarea"
              maxLength={1050}
              addClass={"h-50 rounded-[24px]! resize-none"}
            />
          </div>
          <div className="col-span-full sm:col-span-6">
            <FormField
              name={"phoneNumber"}
              placeholder={"شماره همراه خود را وارد کنید"}
              label={"شماره همراه"}
            />
          </div>
          <div className="col-span-full sm:col-span-6">
            <FormField
              name={"nationalCode"}
              placeholder={"کد ملی خود را وارد کنید"}
              label={"کد ملی"}
            />
          </div>
          <div className="col-span-full sm:col-span-6">
            <label
              htmlFor={"birthDay"}
              className="w-fit bold block mb-3 text-(--text-primary)"
            >
              تاریخ تولد
            </label>
            <BirthDateField name="birthDay" />
          </div>

          <div className="col-span-full sm:col-span-6">
            <h3 className="bold">جنسیت</h3>

            <div className="flex items-center gap-6 px-2 mt-4">
              <label className="flex cursor-pointer items-center gap-2">
                <Field
                  type="radio"
                  name="gender"
                  value="true"
                  className="peer sr-only"
                />
                <span className="size-5 rounded-full border-2 border-(--gray-400) peer-checked:border-(--main-blue) peer-checked:bg-(--main-blue) transition-all" />
                <span className="text-lg">مرد</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2">
                <Field
                  type="radio"
                  name="gender"
                  value="false"
                  className="peer sr-only"
                />
                <span className="size-5 rounded-full border-2 border-(--gray-400) peer-checked:border-(--main-blue) peer-checked:bg-(--main-blue) transition-all" />
                <span className="text-lg">زن</span>
              </label>

              <span className="text-(--main-blue)">انتخاب کنید</span>
            </div>

            <ErrorMessage
              name={"gender"}
              component="p"
              className="mt-1 px-3 text-(--error-text)"
            />
          </div>

          <div className="col-span-full">
            <FormField
              name={"gmail"}
              placeholder={"ایمیل خود را وارد کنید"}
              label={"ایمیل"}
            />
          </div>
          <div className="col-span-full">
            <FormField
              name={"homeAdderess"}
              placeholder={"آدرس محل سکونت خود را وارد کنید"}
              label={"آدرس سکونت"}
            />
          </div>
        </section>

        <SubmitBtn disabled={isPending} />
      </Form>
    </Formik>
  );
};
export default AccountInfo;
