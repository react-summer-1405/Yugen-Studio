import axios from "axios";
import toWav from "audiobuffer-to-wav";

export const speechToText = async (file) => {
  const context = new OfflineAudioContext(1, 1, 16000);
  const buffer = await file.arrayBuffer();
  const audio = await context.decodeAudioData(buffer);
  const wavFile = new File([toWav(audio)], "recording.wav", {
    type: "audio/wav",
  });

  const formData = new FormData();
  formData.append("file", wavFile);
  formData.append("temperature", "0");
  formData.append("response_format", "json");

  const sendRequest = (model) => {
    formData.set("model", model);

    return axios.post(
      "https://api.groq.com/openai/v1/audio/transcriptions",
      formData,
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
        },
      },
    );
  };

  try {
    return await sendRequest("whisper-large-v3-turbo");
  } catch {
    return await sendRequest("whisper-large-v3");
  }
};
