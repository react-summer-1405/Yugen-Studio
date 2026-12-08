import { VoiceRecorder } from "react-voice-recorder-kit";
import { useMutation } from "@tanstack/react-query";
import { speechToText } from "@/core/services/ai/speech.service";
import { toast } from "@/components/ui/toast";
import { useState } from "react";
import { LoaderCircle, Mic } from "lucide-react";

const SpeechToText = ({ onTranscript }) => {
  const [isRecording, setIsRecording] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: speechToText,
    onSuccess: ({ data }) => onTranscript(data.text),
    onError: () => toast.error("تبدیل صدا به متن ناموفق بود"),
  });

  if (isPending) {
    return <LoaderCircle size={20} className="animate-spin" />;
  }

  return isRecording ? (
    <div dir="ltr">
      <VoiceRecorder
        autoStart
        width={240}
        height={40}
        backgroundColor="transparent"
        borderColor="transparent"
        visualizerBarColor="#3772ff"
        iconColor="#3772ff"
        visualizerBarWidth={2}
        visualizerBarGap={2}
        visualizerHeight={24}
        onStop={(file) => {
          setIsRecording(false);
          mutate(file);
        }}
      />
    </div>
  ) : (
    <button
      type="button"
      onClick={() => setIsRecording(true)}
      className="size-10 rounded-full flex items-center justify-center cursor-pointer"
    >
      <Mic size={20} />
    </button>
  );
};

export default SpeechToText;
