import { WandSparkles, LoaderCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { enhanceText } from "@/core/services/ai/ai.service";
import { toast } from "@/components/ui/toast";

const AITextEnhancer = ({ text, setText, mode, disabled = false }) => {
  const { mutate, isPending } = useMutation({
    mutationFn: enhanceText,

    onSuccess: (response) => {
      const enhancedText = response?.data?.content
        ?.filter((item) => item.type === "text")
        .map((item) => item.text)
        .join("\n")
        .trim();

      if (!enhancedText) {
        return toast.error("بهبود متن ناموفق بود");
      }

      setText(enhancedText);
    },

    onError: () => {
      toast.error("بهبود متن ناموفق بود");
    },
  });

  return (
    <button
      type="button"
      title="بهبود متن با هوش مصنوعی"
      disabled={!text?.trim() || isPending || disabled}
      onClick={() => mutate({ text, mode })}
      className="size-10 shrink-0 rounded-full flex items-center justify-center cursor-pointer transition-all hover:bg-(--surface-secondary) disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isPending ? (
        <LoaderCircle size={20} className="animate-spin" />
      ) : (
        <WandSparkles size={20} className="text-(--main-blue)" />
      )}
    </button>
  );
};

export default AITextEnhancer;
