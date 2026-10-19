import { Form, Formik } from "formik";
import FormField from "../../../../../common/components/form-fields/FormField";
import SubmitBtn from "../../../components/SubmitBtn";

const ProfileLinks = () => {
  return (
    <Formik
      initialValues={{
        telegramLink: "",
        linkdinProfile: "",
      }}
      onSubmit={(value) => {
        console.log(value);
      }}
    >
      <Form>
        <section className="w-full xl:w-[80%] 2xl:w-[60%] max-w-300 grid grid-cols-1 gap-4 sm:gap-7">
          <FormField
            name={"telegramLink"}
            placeholder={"لینک تلگرام خود را وارد کنید"}
            label={"تلگرام"}
          />
          <FormField
            name={"linkdinProfile"}
            placeholder={"لینک لینکدین خود را وارد کنید"}
            label={"لینکدین"}
          />
        </section>

        <SubmitBtn />
        
      </Form>
    </Formik>
  );
};
export default ProfileLinks;
