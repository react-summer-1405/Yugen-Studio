import { useEffect, useState } from "react";
import { Sparkles, X, ChevronDown } from "lucide-react";
import { Collapsible } from "radix-ui";
import { useMutation } from "@tanstack/react-query";
import { summarizeText } from "@/core/services/ai/ai.service";
import { getEditorText } from "@/utils/getEditorText";
import AiStatus from "@/components/ui/ai-status";
import { toast } from "@/components/ui/toast";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import { useTranslation } from "react-i18next";

const AISummary = ({ description, title }) => {
  const { t } = useTranslation("common");
  const [isOpen, setIsOpen] = useState(false);
  const [visibleText, setVisibleText] = useState("");

  const {
    mutate,
    data: summary,
    isPending,
  } = useMutation({
    mutationFn: () => summarizeText(getEditorText(description)),
    onError: () => {
      setIsOpen(false);
      toast.error(t("ai.summary.error"));
    },
  });

  useEffect(() => {
    if (!summary) return;
    const words = summary.split(" ");
    let index = 0;

    const interval = setInterval(() => {
      index++;
      setVisibleText(words.slice(0, index).join(" "));
      if (index >= words.length) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [summary]);

  const handleOpenChange = (open) => {
    setIsOpen(open);

    if (open && !summary && !isPending) {
      mutate();
    }
  };

  return (
    <Collapsible.Root
      open={isOpen}
      onOpenChange={handleOpenChange}
      className="flex flex-col w-full"
    >
      <div className="flex items-center flex-wrap gap-3">
        <h2 className="text-xl bold text-(--text-secondary)">{title}</h2>

        <Collapsible.Trigger asChild>
          <button
            type="button"
            disabled={!description}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-(--main-blue)/20 bg-(--main-blue)/7 text-(--main-blue) text-sm hover:bg-(--main-blue)/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles size={17} />
            {t("ai.summary.button")}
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
              {t("ai.summary.title")}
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

          {isPending ? (
            <AiStatus state="thinking" label={t("ai.summary.loading")} timer />
          ) : (
            <Streamdown
              dir="rtl"
              animated
              isAnimating={visibleText !== summary}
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
          )}

          <span className="flex items-center gap-2 text-sm text-(--text-muted) border-t border-(--gray-400) pt-3">
            <Sparkles size={12} className="" />
            {t("ai.summary.disclaimer")}
          </span>
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
};

export default AISummary;
