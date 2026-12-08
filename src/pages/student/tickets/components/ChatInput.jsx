import { useTranslation } from "react-i18next";
import { Send } from "lucide-react";
import SpeechToText from "@/common/components/speech-to-text/SpeechToText";
import AITextEnhancer from "@/common/components/ai-components/ai-text-enhancer/AITextEnhancer";

const ChatInput = ({ message, setMessage, onSend, isPending }) => {
  const { t, i18n } = useTranslation("student");

  return (
    <form
      dir="ltr"
      onSubmit={(e) => {
        e.preventDefault();
        if (!message.trim() || isPending) return;
        onSend();
      }}
      className="flex items-center gap-3 pt-4 border-t border-(--gray-400)"
    >
      <input
        dir={i18n.dir()}
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={t("tickets.chat.placeholder")}
        disabled={isPending}
        className="w-full min-w-0 px-5 py-3 rounded-full bg-(--filter-inputs) outline-none"
      />

      <SpeechToText
        onTranscript={(text) => setMessage((prev) => `${prev} ${text}`.trim())}
      />

      <AITextEnhancer
        text={message}
        setText={setMessage}
        mode="ticket"
        disabled={isPending}
      />

      <button
        type="submit"
        disabled={!message?.trim() || isPending}
        className="size-12 shrink-0 flex items-center justify-center rounded-full bg-(--main-blue) text-(--white) cursor-pointer transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send className="size-5 rtl:-scale-x-100" />
      </button>
    </form>
  );
};

export default ChatInput;
