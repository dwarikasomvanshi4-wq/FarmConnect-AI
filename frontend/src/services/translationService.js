
import api from "./api";

export const translateText = async (
  text,
  targetLanguage,
  sourceLanguage = "auto"
) => {
  if (!text || !String(text).trim()) {
    return text;
  }

  if (!targetLanguage || targetLanguage === "en") {
    return text;
  }

  try {
    const response = await api.post("/translate", {
      text: String(text),
      source: sourceLanguage,
      target: targetLanguage,
    });

    return response.data.translated || text;
  } catch (error) {
    console.error("Translation failed:", error);
    return text;
  }
};
