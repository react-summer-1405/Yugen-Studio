import { Field, Form, Formik } from "formik";
import FormField from "../../../../../common/components/form-fields/FormField";
import SubmitBtn from "../../../components/SubmitBtn";

const AccountInfo = () => {
  return (
    <Formik
      initialValues={{
        fName: "",
        lName: "",
        userAbout: "",
        phoneNumber: "",
        nationalCode: "",
        birthDay: "",
        gender: true,
        gmail: "",
        homeAdderess: "",
      }}
      onSubmit={(value) => {
        console.log(value);
      }}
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
            <FormField
              name={"birthDay"}
              placeholder={"تاریخ تولد خود را وارد کنید"}
              label={"تاریخ تولد"}
            />
          </div>

          <div className="col-span-full sm:col-span-6">
            <h3 className="bold">جنسیت</h3>

            <div className="flex items-center gap-6 px-2 mt-3">
              <label className="flex cursor-pointer items-center gap-2">
                <Field
                  type="radio"
                  name="gender"
                  value="true"
                  className="peer hidden"
                />
                <span className="size-5 rounded-full border-2 border-(--gray-400) peer-checked:border-(--main-blue) peer-checked:bg-(--main-blue) transition-all" />
                <span className="text-lg">مرد</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2">
                <Field
                  type="radio"
                  name="gender"
                  value="false"
                  className="peer hidden"
                />
                <span className="size-5 rounded-full border-2 border-(--gray-400) peer-checked:border-(--main-blue) peer-checked:bg-(--main-blue) transition-all" />
                <span className="text-lg">زن</span>
              </label>

              <span className="text-(--main-blue)">انتخاب کنید</span>
            </div>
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

        <SubmitBtn/>
      </Form>
    </Formik>
  );
};
export default AccountInfo;
