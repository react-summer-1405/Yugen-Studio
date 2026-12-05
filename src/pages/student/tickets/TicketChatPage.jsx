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
import { dateConversion } from "../../../utils/dateConversion";

const DateToTime = (date) => {
  return new Date(date).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const TicketChatPage = () => {
  const { id } = useParams();

  const queryClient = useQueryClient();
  const {
    data: chat,
    isLoading,
    isError,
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
  const chatArea = useRef(null);

  const scrollToBottom = () => {
    if (chatArea.current) {
      chatArea.current.scrollTop = chatArea.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat?.id, chat?.ticketMessages?.length]);

  const { mutate, isPending } = useMutation({
    mutationFn: sendTicketMessage,

    onSuccess: () => {
      setMessage("");

      return queryClient.invalidateQueries({
        queryKey: ["ticket", "messages", id],
      });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "ارسال پیام ناموفق بود");
    },
  });

  console.log(chat?.ticketMessages);

  if (isLoading) return <div>در حال دریافت مکالمه...</div>;

  return (
    <div className="flex flex-col flex-1 pb-1">
      <ChatHeader chat={chat ?? []} />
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
            time={DateToTime(message.insertDate)}
          />
        ))}
      </div>

      {chat.isDone ? (
        <div className="py-4 text-center text-(--text-primary) opacity-80">
          این تیکت بسته شده است.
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
