import { ErrorMessage, Field, Form, Formik } from "formik";
import PostCommentIcon from "../../../../svg/send.svg?react";
import CloseIcon from "../../../../../../svg/cross.svg?react";
import * as Yup from "yup";
import { useContext, useState } from "react";
import { CommentsContext } from "../../../../context/CommentsContext";
import { toast } from "@/components/ui/toast";
import { MessageSquare, MessageSquareOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import EmojiPickerBtn from "@/common/components/EmojiPickerBtn";
import { useTranslation } from "react-i18next";
import AITextEnhancer from "@/common/components/ai-components/ai-text-enhancer/AITextEnhancer";

const getCommentValidationSchema = (t) =>
  Yup.object({
    commentTitle: Yup.string()
      .trim()
      .required(t("comments.titleRequired"))
      .max(100, t("comments.titleMax")),

    commentContent: Yup.string()
      .trim()
      .required(t("comments.textRequired"))
      .min(3, t("comments.textMin"))
      .max(500, t("comments.textMax")),
  });

const ModalCommentForm = ({ isReply, onOpenChange, replyToId }) => {
  const { t } = useTranslation();

  const commentIconBaseStyle =
    "flex size-10 shrink-0 items-center justify-center rounded-full cursor-pointer transition-all duration-200 active:scale-95";

  const commentFieldBaseStyle =
    "py-2 bg-transparent px-2 outline-none placeholder:text-(--text-secondary) resize-none field-sizing-content w-full min-w-0 max-w-full min-h-9 max-h-40";

  const [activeField, setActiveField] = useState("commentTitle");

  const {
    submitComment,
    submitCommentReply,
    isSubmittingComment,
    isSubmittingCommentReply,
  } = useContext(CommentsContext);

  const handleSubmit = async (values) => {
    const commentData = {
      title: values.commentTitle.trim(),
      describe: values.commentContent.trim(),
    };

    try {
      if (isReply) {
        if (!replyToId) {
          toast.error(t("comments.missingCommentId"), {
            icon: toastIcon(MessageSquareOff),
          });
          return;
        }

        await submitCommentReply({
          ...commentData,
          replyToId,
        });
      } else {
        await submitComment(commentData);
      }

      toast.success(
        t(isReply ? "comments.submittedReply" : "comments.submittedComment"),
        {
          icon: toastIcon(MessageSquare),
        },
      );

      onOpenChange(false);
    } catch {
      return;
    }
  };

  return (
    <Formik
      initialValues={{
        commentTitle: "",
        commentContent: "",
      }}
      validationSchema={getCommentValidationSchema(t)}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue }) => (
        <Form className="relative flex items-center gap-3 rounded-4xl border border-(--main-blue) px-2 py-1 transition-all">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className={`${
              !isReply ? "sm:hidden" : "hidden sm:block"
            } absolute top-0 inset-s-3.5 self-start mt-2 rounded-full p-1.5 shrink-0 border-2 border-(--gray-400) text-(--text-muted) transition-colors hover:bg-(--surface-secondary-hover) hover:text-(--text-primary) cursor-pointer`}
          >
            <CloseIcon className="size-3" />
          </button>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmittingComment || isSubmittingCommentReply}
              className={`${commentIconBaseStyle} bg-(--main-blue) text-white hover:opacity-85`}
            >
              <PostCommentIcon className="size-5" />
            </button>

            <AITextEnhancer
              text={values.commentContent}
              setText={(text) => setFieldValue("commentContent", text)}
              mode="comment"
              disabled={isSubmittingComment || isSubmittingCommentReply}
            />

            <EmojiPickerBtn
              className={`${commentIconBaseStyle} border-2 border-(--gray-400) bg-(--page-bg) text-(--main-blue) hover:border-(--main-blue)`}
              onEmojiSelect={(emoji) => {
                const maxLength = activeField === "commentTitle" ? 100 : 500;
                const nextValue = values[activeField] + emoji;

                if (nextValue.length <= maxLength) {
                  setFieldValue(activeField, nextValue);
                }
              }}
            />
          </div>

          <div className="flex flex-1 min-w-0 flex-col w-full">
            <Field
              name="commentTitle"
              as="textarea"
              rows={1}
              maxLength={100}
              placeholder={t("comments.titlePlaceholder")}
              className={commentFieldBaseStyle}
              onFocus={() => setActiveField("commentTitle")}
            />

            <ErrorMessage
              name="commentTitle"
              component="p"
              className="text-(--main-red) text-sm px-2"
            />

            <span
              className={`${
                values.commentTitle.length < 100
                  ? "text-(--text-muted)"
                  : "text-(--main-red)"
              } text-xs self-end me-2 leading-4`}
            >
              {values.commentTitle.length}/100
            </span>

            <hr className="border border-(--gray-400)" />

            <Field
              name="commentContent"
              as="textarea"
              rows={1}
              maxLength={500}
              placeholder={t("comments.textPlaceholder")}
              className={commentFieldBaseStyle}
              onFocus={() => setActiveField("commentContent")}
            />

            <ErrorMessage
              name="commentContent"
              component="p"
              className="text-(--main-red) text-sm px-2"
            />

            <span
              className={`${
                values.commentContent.length < 500
                  ? "text-(--text-muted)"
                  : "text-(--main-red)"
              } text-xs self-end me-2 leading-4`}
            >
              {values.commentContent.length}/500
            </span>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ModalCommentForm;