import { Sparkles } from "lucide-react";
// import StreamingResponse from "../../../components/ui/streaming-response";
import { Streamdown } from "streamdown";
import "streamdown/styles.css";
import { useEffect, useState } from "react";
import { code } from "@streamdown/code";

const AIChatMessage = ({ message }) => {
  const isMine = message.role === "user";

  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    if (isMine) return;

    const words = message.content.split(" ");
    let index = 0;

    const interval = setInterval(() => {
      index++;

      setVisibleText(words.slice(0, index).join(" "));

      if (index >= words.length) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [message.content, isMine]);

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
          <Streamdown
            dir="rtl"
            animated
            isAnimating={visibleText !== message.content}
            plugins={{ code: code }}
            translations={{
              openExternalLink: "باز کردن لینک",
              externalLinkWarning:
                "شما در حال خروج از وب‌سایت آکادمی بحر هستید.",
              openLink: "باز کردن لینک",
              copyLink: "کپی لینک",
              copied: "کپی شد",
              close: "بستن",
              copy: "کپی",
              download: "دانلود",
            }}
          >
            {visibleText}
          </Streamdown>
        )}
      </div>
    </div>
  );
};

export default AIChatMessage;
