import { Sparkles } from "lucide-react";
import StreamingResponse from "../../../components/ui/streaming-response";

const AIChatMessage = ({ message }) => {
  const isMine = message.role === "user";

  return (
    <div className={"flex gap-2 items-start"}>
      {!isMine && (
        <div className="size-8 shrink-0 rounded-full bg-(--main-blue)/10 flex items-center justify-center">
          <Sparkles size={17} className="text-(--main-blue)" />
        </div>
      )}

      <div
        className={`text-sm leading-7 whitespace-pre-wrap wrap-break-word min-w-0 ${
          isMine
            ? "max-w-[85%] bg-(--surface-secondary) rounded-2xl px-4 py-2 shadow-sm"
            : "flex-1 py-1"
        }`}
      >
        {isMine ? (
          message.content
        ) : (
          <StreamingResponse text={message.content} status="done" actions />
        )}
      </div>
    </div>
  );
};

export default AIChatMessage;
