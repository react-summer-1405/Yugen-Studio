import { Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AIChatMessage from "./AIChatMessage";
import { useMutation } from "@tanstack/react-query";
import OpenRouterIcon from "./svg/openrouter-color.svg?react";
import GemmaIcon from "./svg/gemma-color.svg?react";
import NvidiaIcon from "./svg/nvidia-color.svg?react";
import OpenAiIcon from "./svg/openai.svg?react";
import ClaudeIcon from "./svg/claude-color.svg?react";
import { sendAIMessage } from "@/core/services/ai/ai.service";
import AiStatus from "@/components/ui/ai-status";
import FluidOrb from "@/components/ui/fluid-orb";
import PromptBox from "@/components/ui/prompt-box";
import ModelPicker from "@/components/ui/model-picker";
import { toast } from "@/components/ui/toast";
import { useTranslation } from "react-i18next";
import AITextEnhancer from "../ai-text-enhancer/AITextEnhancer";
import SpeechToText from "../../speech-to-text/SpeechToText";

const models = [
  {
    id: "openrouter/free",
    name: "Auto",
    provider: "OpenRouter",
    apiProvider: "openrouter",
    description: "ai.models.autoDescription",
    icon: <OpenRouterIcon className="size-4" />,
  },
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    apiProvider: "anthropic",
    description: "ai.models.fastEveryday",
    icon: <ClaudeIcon className="size-4" />,
  },
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    apiProvider: "anthropic",
    description: "ai.models.advancedCoding",
    icon: <ClaudeIcon className="size-4" />,
  },
  {
    id: "openai/gpt-oss-20b",
    name: "GPT-OSS 20B",
    provider: "OpenAI",
    apiProvider: "groq",
    description: "ai.models.fastEveryday",
    icon: <OpenAiIcon className="size-4" />,
  },
  {
    id: "openai/gpt-oss-120b",
    name: "GPT-OSS 120B",
    provider: "OpenAI",
    apiProvider: "groq",
    description: "ai.models.advancedCoding",
    icon: <OpenAiIcon className="size-4" />,
  },
  {
    id: "google/gemma-4-26b-a4b-it:free",
    name: "Gemma 4 26B",
    provider: "Google",
    apiProvider: "openrouter",
    description: "ai.models.general",
    icon: <GemmaIcon className="size-4" />,
  },
  {
    id: "google/gemma-4-31b-it:free",
    name: "Gemma 4 31B",
    provider: "Google",
    apiProvider: "openrouter",
    description: "ai.models.coding",
    icon: <GemmaIcon className="size-4" />,
  },
  {
    id: "particle-ai/particle-1:free",
    name: "Particle-1",
    provider: "Particle AI",
    apiProvider: "openrouter",
    description: "ai.models.coding",
    icon: <OpenRouterIcon className="size-4" />,
  },
  {
    id: "nvidia/nemotron-3.5-super-vl:free",
    name: "Nemotron 3.5 Super",
    provider: "NVIDIA",
    apiProvider: "openrouter",
    description: "ai.models.balanced",
    icon: <NvidiaIcon className="size-4" />,
  },
  {
    id: "nvidia/nemotron-3-ultra-550b-a55b:free",
    name: "Nemotron 3 Ultra",
    provider: "NVIDIA",
    apiProvider: "openrouter",
    description: "ai.models.complexCoding",
    icon: <NvidiaIcon className="size-4" />,
  },
];

const AIChatWindow = ({ onClose }) => {
  const { t } = useTranslation("common");
  const [model, setModel] = useState("openrouter/free");
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const chatArea = useRef(null);

  const { mutate, isPending } = useMutation({
    mutationFn: sendAIMessage,

    onSuccess: (response, { apiProvider }) => {
      const content =
        apiProvider === "anthropic"
          ? response.data.content
              .filter((item) => item.type === "text")
              .map((item) => item.text)
              .join("\n")
          : response.data.choices[0].message.content;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content,
        },
      ]);
    },

    onError: () => {
      toast.error(t("ai.chat.responseError"));
    },
  });

  const translatedModels = models.map((item) => ({
    ...item,
    name: item.id === "openrouter/free" ? t("ai.models.auto") : item.name,
    description: t(item.description),
  }));

  const scrollToBottom = () => {
    if (chatArea.current) {
      chatArea.current.scrollTo({
        top: chatArea.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length, isPending]);

  const handleSendMessage = (prompt) => {
    if (!prompt.trim() || isPending) return;

    const newMessage = {
      role: "user",
      content: prompt.trim(),
    };

    const updatedMessages = [...messages, newMessage];
    const selectedModel = models.find((item) => item.id === model);

    setMessages(updatedMessages);
    setPrompt("");

    mutate({
      messages: updatedMessages,
      model,
      apiProvider: selectedModel.apiProvider,
    });
  };

  return (
    <div className="w-160 max-w-[calc(100vw-40px)] h-170 max-h-[calc(100dvh-200px)] flex flex-col rounded-3xl border border-(--gray-400) bg-(--page-bg) shadow-2xl">
      <div className="flex items-center justify-between p-4 border-b border-(--gray-400)">
        <div className="flex items-center gap-3">
          <Sparkles size={22} className="text-(--main-blue)" />

          <span className="bold">{t("ai.chat.assistantName")}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="size-9 flex items-center justify-center rounded-full hover:bg-(--surface-secondary) transition-all cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>

      <div
        ref={chatArea}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4"
      >
        {messages.length ? (
          <div className="flex flex-col gap-6">
            {messages.map((message, index) => (
              <AIChatMessage key={index} message={message} />
            ))}

            {isPending && (
              <AiStatus
                state="thinking"
                label={t("ai.chat.receivingResponse")}
                timer
              />
            )}
          </div>
        ) : (
          <div className="min-h-full flex flex-col items-center justify-center gap-3 text-center">
            <div className="rounded-full ring-1 ring-(--main-blue)/15 shadow-[0_0_25px_#3772ff30]">
              <FluidOrb size={85} color="#3772ff" />
            </div>

            <h2 className="text-xl bold">{t("ai.chat.welcome")}</h2>

            <p className="text-sm text-(--text-secondary)">
              {t("ai.chat.subtitle")}
            </p>
          </div>
        )}
      </div>

      <div className="p-3 shrink-0">
        <PromptBox
          className="w-full"
          placeholder={t("ai.chat.placeholder")}
          value={prompt}
          onValueChange={setPrompt}
          onSubmit={handleSendMessage}
          hint=""
          efforts={[{}]}
          actions={
            <>
              <ModelPicker
                models={translatedModels}
                value={model}
                onChange={setModel}
                searchable={false}
                dir="ltr"
              />

              <AITextEnhancer
                text={prompt}
                setText={setPrompt}
                mode="prompt"
                disabled={isPending}
              />

              <SpeechToText
                onTranscript={(text) =>
                  setPrompt((prev) => `${prev} ${text}`.trim())
                }
              />
            </>
          }
        />
      </div>
    </div>
  );
};

export default AIChatWindow;