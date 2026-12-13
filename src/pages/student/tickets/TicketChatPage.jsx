import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTicketMessages,
  sendTicketMessage,
} from "../../../core/services/ticket/ticket.service";
import { toast } from "@/components/ui/toast";
import ChatHeader from "./components/ChatHeader";
import ChatBubble from "./components/ChatBubble";
import ChatInput from "./components/ChatInput";
import RefetchButton from "../../../common/components/RefetchButton";

const dateToTime = (date, locale) => {
  return new Date(date).toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tehran",
  });
};

const TicketChatPage = () => {
  const { t, i18n } = useTranslation("student");
  const locale = i18n.resolvedLanguage === "fa" ? "fa-IR" : "en-US";

  const { id } = useParams();

  const queryClient = useQueryClient();

  const {
    data: chat,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["ticket", "messages", id],
    queryFn: () => getTicketMessages(id),
    select: (response) => response.data,
    enabled: Boolean(id),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
  });

  const [message, setMessage] = useState("");
  const [optimisticMessage, setOptimisticMessage] = useState(null);
  const chatArea = useRef(null);

  const scrollToBottom = () => {
    if (chatArea.current) {
      chatArea.current.scrollTop = chatArea.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat?.id, chat?.ticketMessages?.length, optimisticMessage]);

  const { mutate, isPending } = useMutation({
    mutationFn: sendTicketMessage,

    onMutate: ({ text }) => {
      setOptimisticMessage({
        text,
        insertDate: new Date().toISOString(),
      });

      setMessage("");
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["ticket", "messages", id],
      });

      setOptimisticMessage(null);
    },

    onError: (error, { text }) => {
      setOptimisticMessage(null);
      setMessage((prev) => `${text} ${prev}`.trim());

      toast.error(
        error.response?.data?.message || t("tickets.chat.sendError"),
      );
    },
  });

  if (isLoading) return <div>{t("tickets.chat.loading")}</div>;

  if (!chat) return <RefetchButton onClick={refetch} />;

  return (
    <div dir={i18n.dir()} className="flex flex-col flex-1 pb-1">
      <ChatHeader chat={chat} />

      <div
        ref={chatArea}
        className="flex-1 min-h-0 max-h-[calc(100dvh-260px)] overflow-y-auto flex flex-col gap-4 py-5 px-2"
      >
        <ChatBubble text={chat?.describe} isMine={true} />

        {chat?.ticketMessages?.map((message) => (
          <ChatBubble
            key={message.id}
            text={message.text}
            isMine={!message.isSupport}
            isSeen={message.IsSeen}
            time={dateToTime(message.insertDate, locale)}
          />
        ))}

        {optimisticMessage && (
          <ChatBubble
            text={optimisticMessage.text}
            isMine={true}
            isSeen={false}
            time={dateToTime(optimisticMessage.insertDate, locale)}
          />
        )}
      </div>

      {chat.isDone ? (
        <div className="py-4 text-center text-(--text-primary) opacity-80">
          {t("tickets.chat.closed")}
        </div>
      ) : (
        <ChatInput
          message={message}
          setMessage={setMessage}
          isPending={isPending}
          onSend={() =>
            mutate({
              text: message.trim(),
              ticketId: id,
            })
          }
        />
      )}
    </div>
  );
};

export default TicketChatPage;