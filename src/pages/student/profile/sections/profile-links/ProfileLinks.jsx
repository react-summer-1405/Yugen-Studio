import { Form, Formik } from "formik";
import FormField from "../../../../../common/components/form-fields/FormField";
import SubmitBtn from "../../../components/SubmitBtn";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUserDetails,
  updateUserLinks,
} from "../../../../../core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import { useUserDetails } from "../../../../../hook/useUserDetails";

const validationSchema = Yup.object({
  telegramLink: Yup.string().url('لینک وارد شده معبتر نیست')
    .required("وارد کردن لینک تلگرام الزامی است")
    .trim(),
  linkdinProfile: Yup.string().url('لینک وارد شده معبتر نیست')
    .required("وارد کردن لینک لیندکدین الزامی است")
    .trim(),
});

const ProfileLinks = () => {
  const { data } = useUserDetails();

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateUserLinks,

    onSuccess: () => {
      toast.success("عملیات با موفقیت انجام شد");

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "ثبت اطلاعات شکست خورد");
    },
  });

  console.log(data);

  return (
    <Formik
      enableReinitialize
      initialValues={{
        telegramLink: data?.telegramLink ?? "",
        linkdinProfile: data?.linkdinProfile ?? "",
      }}
      validationSchema={validationSchema}
      onSubmit={(value) => {
        if (!data?.birthDay) {
          toast.error("لطفا بخش اطلاعات حساب کاربری را تکمیل کنید");
          return;
        }

        mutate({
          ...value,
          birthDay: data?.birthDay,
        });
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

        <SubmitBtn disabled={isPending} />
      </Form>
    </Formik>
  );
};
export default ProfileLinks;
