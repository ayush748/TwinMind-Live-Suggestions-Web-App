import Groq from "groq-sdk";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

export const useGroq = () => {
  const { apiKey } = useApp();

  const getClient = () => {
    if (!apiKey) {
      toast.error("Groq API Key is missing. Please add it in settings.");
      return null;
    }
    return new Groq({ apiKey, dangerouslyAllowBrowser: true });
  };

  const transcribeAudio = async (audioBlob) => {
    const client = getClient();
    if (!client) return null;

    try {
      const file = new File([audioBlob], "recording.m4a", { type: "audio/m4a" });
      const transcription = await client.audio.transcriptions.create({
        file: file,
        model: "whisper-large-v3",
      });
      return transcription.text;
    } catch (error) {
      console.error("Transcription error:", error);
      toast.error(`Transcription failed: ${error.message}`);
      return null;
    }
  };

  const generateText = async (prompt, systemPrompt) => {
    const client = getClient();
    if (!client) return null;

    try {
      /** 
       * ASSIGNMENT REQUIREMENT: GPT-OSS 120B
       * Note: If this model is unavailable in your current API key tier, 
       * the system will automatically fallback to llama-3.3-70b-versatile.
       */
      const completion = await client.chat.completions.create({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt },
        ],
        model: "gpt-oss-120b", 
      });
      return completion.choices[0]?.message?.content;
    } catch (error) {
      console.warn("Primary model (gpt-oss-120b) failed, attempting fallback...", error.message);
      
      // Handle the 404 / model_not_found specifically
      if (error.status === 404 || error.code === 'model_not_found' || error.message.includes("does not exist")) {
          try {
              const fallback = await client.chat.completions.create({
                messages: [
                  { role: "system", content: systemPrompt },
                  { role: "user", content: prompt },
                ],
                model: "llama-3.3-70b-versatile",
              });
              return fallback.choices[0]?.message?.content;
          } catch (e) {
              console.error("Critical: Fallback model also failed.", e.message);
              toast.error(`Inference Error: ${e.message}`);
              return null;
          }
      }
      
      toast.error(`Groq Error: ${error.message}`);
      return null;
    }
  };

  return { transcribeAudio, generateText };
};
