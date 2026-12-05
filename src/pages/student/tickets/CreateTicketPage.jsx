import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../../../core/services/ticket/ticket.service";
import { toast } from "@/components/ui/toast";
import FormField from "../../../common/components/form-fields/FormField";
import SubmitBtn from "../components/SubmitBtn";

const validationSchema = Yup.object({
  problem: Yup.string().trim().required("موضوع تیکت الزامی است"),
  describe: Yup.string().trim().required("توضیحات تیکت الزامی است"),
});

const CreateTicketPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createTicket,
    onSuccess: async () => {
      toast.success("تیکت با موفقیت ایجاد شد");

      await queryClient.invalidateQueries({
        queryKey: ["ticket", "myTickets"],
      });

      navigate("/student/tickets");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "ایجاد تیکت ناموفق بود");
    },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl bold">ایجاد تیکت جدید</h1>

        <p className="text-(--text-secondary)">
          مشکل یا درخواست خود را با تیم پشتیبانی در میان بگذارید.
        </p>
      </div>

      <Formik
        initialValues={{
          problem: "",
          describe: "",
          errorId: null,
          ticketTypeId: null,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => mutate(values)}
      >
        <Form>
          <section className="w-full xl:w-[70%] max-w-300">
            <FormField
              name="problem"
              placeholder="موضوع تیکت خود را وارد کنید"
              label="موضوع تیکت"
              maxLength={100}
              addClass="mb-2"
            />

            <FormField
              name="describe"
              placeholder="مشکل یا درخواست خود را شرح دهید"
              label="توضیحات تیکت"
              as="textarea"
              maxLength={2000}
              addClass="h-50 rounded-[24px]! resize-none"
            />
          </section>

          <SubmitBtn disabled={isPending} text="ارسال"/>
        </Form>
      </Formik>
    </div>
  );
};
export default CreateTicketPage;
