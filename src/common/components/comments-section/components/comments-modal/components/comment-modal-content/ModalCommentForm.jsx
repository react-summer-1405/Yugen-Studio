import { ErrorMessage, Field, Form, Formik } from "formik";
import PostCommentIcon from "../../../../svg/send.svg?react";
import SelectEmojiIcon from "../../../../svg/smile.svg?react";
import CloseIcon from "../../../../../../svg/cross.svg?react";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { addCourseComment } from "../../../../../../../core/services/comments/comments.service";
import { toast } from "react-toastify";
import { useContext } from "react";
import { CommentsContext } from "../../../../context/CommentsContext";

const commentValidationSchema = Yup.object({
  commentTitle: Yup.string()
    .trim()
    .required("عنوان نظر الزامی است")
    .max(100, "عنوان نمی‌تواند بیشتر از 100 کاراکتر باشد"),

  commentContent: Yup.string()
    .trim()
    .required("متن نظر الزامی است")
    .min(3, "متن نظر باید حداقل ۳ کاراکتر باشد")
    .max(500, "متن نمی‌تواند بیشتر از 500 کاراکتر باشد"),
});

const ModalCommentForm = ({ isReply, onOpenChange }) => {
  const commentIconBaseStyle =
    "flex size-10 shrink-0 items-center justify-center rounded-full cursor-pointer transition-all duration-200 active:scale-95";
  const commentFieldBaseStyle =
    "py-2 bg-transparent px-2 outline-none placeholder:text-(--text-secondary)";

  const { mutate } = useMutation({
    mutationFn: addCourseComment,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      console.log("response", response);
    },
    
    onError: (error) => {
      toast.error(error.response?.data?.message);
      console.log("error", error);
    },
  });

  const { CourseId } = useContext(CommentsContext);

  return (
    <Formik
      initialValues={{
        commentTitle: "",
        commentContent: "",
      }}
      validationSchema={commentValidationSchema}
      onSubmit={(values) =>
        mutate({
          CourseId: CourseId,
          title: values.commentTitle.trim(),
          describe: values.commentContent.trim(),
        })
      }
    >
      {({ values }) => (
        <Form className="relative flex items-start gap-3 rounded-4xl border border-(--main-blue) px-3 py-1">
          {isReply && (
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="self-start mt-2 rounded-full p-1.5 shrink-0 border-2 border-(--gray-400) text-(--text-muted) transition-colors hover:bg-(--surface-secondary-hover) hover:text-(--text-primary) cursor-pointer"
            >
              <CloseIcon className="size-3" />
            </button>
          )}
          <div className="flex gap-3 mt-5">
            <button
              type="submit"
              className={`${commentIconBaseStyle} bg-(--main-blue) text-white hover:opacity-85 `}
            >
              <PostCommentIcon className="size-5" />
            </button>
            <button
              type="button"
              className={`${commentIconBaseStyle} border-2 border-(--gray-400) bg-(--page-bg) text-(--main-blue) hover:border-(--main-blue)`}
            >
              <SelectEmojiIcon className="size-5" />
            </button>
          </div>
          <div className="flex flex-col w-full">
            <Field
              name="commentTitle"
              placeholder="عنوان نظر خود را بنویسید"
              className={commentFieldBaseStyle}
            />
            <hr className="border border-(--gray-400)" />
            <Field
              as="textarea"
              name="commentContent"
              rows={1}
              maxLength={500}
              placeholder="متن نظر خود را بنویسید"
              className={`${commentFieldBaseStyle} resize-none`}
              onInput={(e) => {
                e.currentTarget.style.height = "auto";
                e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
              }}
            />
            <span
              className={`${values.commentContent.length < 500 ? `text-(--text-muted)` : "text-(--main-red)"} text-xs self-end ml-2 mb-1`}
            >
              {values.commentContent.length}/500
            </span>
            <div className="flex flex-col gap-1">
              <ErrorMessage
                name="commentTitle"
                component="p"
                className="text-(--main-red)"
              />
              <ErrorMessage
                name="commentContent"
                component="p"
                className="text-(--main-red)"
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};
export default ModalCommentForm;
