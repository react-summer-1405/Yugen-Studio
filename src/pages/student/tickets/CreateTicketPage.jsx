import { useTranslation } from "react-i18next";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../../../core/services/ticket/ticket.service";
import { toast } from "@/components/ui/toast";
import FormField from "../../../common/components/form-fields/FormField";
import SubmitBtn from "../components/SubmitBtn";

const CreateTicketPage = () => {
  const { t } = useTranslation("student");

  const validationSchema = Yup.object({
    problem: Yup.string().trim().required(t("tickets.createForm.subjectRequired")),
    describe: Yup.string().trim().required(t("tickets.createForm.descriptionRequired")),
  });

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createTicket,
    onSuccess: async () => {
      toast.success(t("tickets.createForm.created"));

      await queryClient.invalidateQueries({
        queryKey: ["ticket", "myTickets"],
      });

      navigate("/student/tickets");
    },
    onError: () => {
      toast.error(t("tickets.createForm.createError"));
    },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl bold">{t("tickets.createForm.title")}</h1>

        <p className="text-(--text-secondary)">
          {t("tickets.createForm.description")}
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
              placeholder={t("tickets.createForm.subjectPlaceholder")}
              label={t("tickets.createForm.subject")}
              maxLength={100}
              addClass="mb-2"
            />

            <FormField
              name="describe"
              placeholder={t("tickets.createForm.descriptionPlaceholder")}
              label={t("tickets.createForm.descriptionLabel")}
              as="textarea"
              maxLength={2000}
              addClass="h-50 rounded-[24px]! resize-none"
            />
          </section>

          <SubmitBtn disabled={isPending} text={t("tickets.createForm.send")} />
        </Form>
      </Formik>
    </div>
  );
};
export default CreateTicketPage;
