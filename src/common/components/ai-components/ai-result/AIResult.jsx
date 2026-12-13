import { useEffect, useState } from "react";
import { Sparkles, X, ChevronDown } from "lucide-react";
import { Collapsible } from "radix-ui";
import AiStatus from "@/components/ui/ai-status";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import { useTranslation } from "react-i18next";
import RefetchButton from "../../RefetchButton";

const AIResult = ({
  title,
  buttonText,
  panelTitle,
  loadingText,
  result = "",
  isOpen,
  onOpenChange,
  isLoading,
  isError,
  onRetry,
  disabled = false,
}) => {
  const { t, i18n } = useTranslation("common");
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    if (!result) return;

    const words = result.split(" ");
    let index = 0;

    const interval = setInterval(() => {
      index++;
      setVisibleText(words.slice(0, index).join(" "));

      if (index >= words.length) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [result]);

  return (
    <Collapsible.Root
      open={isOpen}
      onOpenChange={onOpenChange}
      className="flex flex-col w-full"
    >
      <div className="flex items-center flex-wrap gap-3">
        {title && (
          <h2 className="text-xl bold text-(--text-secondary)">{title}</h2>
        )}

        <Collapsible.Trigger asChild>
          <button
            type="button"
            disabled={disabled}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-(--main-blue)/20 bg-(--main-blue)/7 text-(--main-blue) text-sm hover:bg-(--main-blue)/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles size={17} />
            {buttonText}
            <ChevronDown
              size={15}
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </Collapsible.Trigger>
      </div>

      <Collapsible.Content className="ai-summary-content overflow-hidden">
        <div className="border border-(--main-blue)/20 bg-(--main-blue)/7 text-(--text-primary) rounded-2xl p-5 mt-4 flex flex-col gap-4">
          <div className="flex justify-between">
            <div className="flex items-center gap-2 text-lg bold">
              <Sparkles size={18} className="text-(--main-blue)" />
              {panelTitle}
            </div>

            <Collapsible.Trigger asChild>
              <button
                type="button"
                className="cursor-pointer text-(--text-secondary) hover:text-(--text-primary)"
              >
                <X size={18} />
              </button>
            </Collapsible.Trigger>
          </div>

          {isLoading ? (
            <AiStatus state="thinking" label={loadingText} timer />
          ) : isError && !result ? (
            onRetry ? (
              <RefetchButton onClick={onRetry} />
            ) : (
              <p className="text-sm text-(--main-red)">
                خطا در دریافت پاسخ هوش مصنوعی
              </p>
            )
          ) : (
            result && (
              <Streamdown
                dir={i18n.dir()}
                animated
                isAnimating={visibleText !== result}
                plugins={{ code }}
                translations={{
                  openExternalLink: t("ai.streamdown.openExternalLink"),
                  externalLinkWarning: t("ai.streamdown.externalLinkWarning"),
                  openLink: t("ai.streamdown.openLink"),
                  copyLink: t("ai.streamdown.copyLink"),
                  copied: t("ai.streamdown.copied"),
                  close: t("ai.streamdown.close"),
                  copy: t("ai.streamdown.copy"),
                  download: t("ai.streamdown.download"),
                }}
              >
                {visibleText}
              </Streamdown>
            )
          )}
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
};

export default AIResult;
