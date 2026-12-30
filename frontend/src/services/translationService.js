
import api from "./api";

const translationCache = new Map();

export const translateText = async (
  text,
  targetLanguage,
  sourceLanguage = "auto"
) => {
  if (!text || !String(text).trim()) {
    return text;
  }

  if (!targetLanguage || sourceLanguage === targetLanguage) {
  return text;

  }

  const originalText = String(text).trim();

  const cacheKey = `${sourceLanguage}:${targetLanguage}:${originalText}`;

  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey);
  }

  try {
    const response = await api.post("/translate", {
      text: originalText,
      source: sourceLanguage,
      target: targetLanguage,
    });

    const translated =
      response.data?.translated ||
      response.data?.translatedText ||
      originalText;

    translationCache.set(cacheKey, translated);

    return translated;
  } catch (error) {
    console.error("Translation failed:", error);
    return originalText;
  }
};
