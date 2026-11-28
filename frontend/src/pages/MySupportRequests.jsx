
import { useEffect, useState } from "react";
import api from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import { translateText } from "../services/translationService";

const translations = {
  en: {
    title: "My Support Requests",
    subtitle: "Track your queries and view the latest status of your requests.",
    refresh: "Refresh",
    loading: "Loading...",
    loadingRequests: "Loading your support requests...",
    tryAgain: "Try Again",
    emptyTitle: "No Support Requests Yet",
    emptyMessage: "Any support requests you submit will appear here.",
    request: "Request",
    yourMessage: "Your Message",
    submitted: "Submitted On",
    updated: "Last Updated",
    na: "N/A",
    pending: "Pending",
    progress: "In Progress",
    resolved: "Resolved",
    pendingMessage: "Your request is waiting to be reviewed by our support team.",
    progressMessage: "Our support team is currently working on your request.",
    resolvedMessage: "Your request has been resolved.",
    loadError: "Unable to load your support requests.",
  },
  hi: {
    title: "मेरे सहायता अनुरोध",
    subtitle: "अपने सवालों और अनुरोधों की नवीनतम स्थिति देखें।",
    refresh: "रिफ्रेश करें",
    loading: "लोड हो रहा है...",
    loadingRequests: "आपके सहायता अनुरोध लोड हो रहे हैं...",
    tryAgain: "फिर से प्रयास करें",
    emptyTitle: "अभी कोई सहायता अनुरोध नहीं है",
    emptyMessage: "आपके द्वारा भेजे गए सहायता अनुरोध यहाँ दिखाई देंगे।",
    request: "अनुरोध",
    yourMessage: "आपका संदेश",
    submitted: "जमा करने की तारीख",
    updated: "अंतिम अपडेट",
    na: "उपलब्ध नहीं",
    pending: "लंबित",
    progress: "प्रगति पर",
    resolved: "हल किया गया",
    pendingMessage: "आपका अनुरोध हमारी सहायता टीम द्वारा समीक्षा की प्रतीक्षा कर रहा है।",
    progressMessage: "हमारी सहायता टीम आपके अनुरोध पर काम कर रही है।",
    resolvedMessage: "आपका अनुरोध हल कर दिया गया है।",
    loadError: "आपके सहायता अनुरोध लोड नहीं हो पाए।",
  },
  kn: {
    title: "ನನ್ನ ಸಹಾಯ ವಿನಂತಿಗಳು",
    subtitle: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ವಿನಂತಿಗಳ ಇತ್ತೀಚಿನ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    refresh: "ಮರುಲೋಡ್ ಮಾಡಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    loadingRequests: "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    emptyTitle: "ಇನ್ನೂ ಯಾವುದೇ ಸಹಾಯ ವಿನಂತಿಗಳಿಲ್ಲ",
    emptyMessage: "ನೀವು ಸಲ್ಲಿಸಿದ ಸಹಾಯ ವಿನಂತಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    request: "ವಿನಂತಿ",
    yourMessage: "ನಿಮ್ಮ ಸಂದೇಶ",
    submitted: "ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ",
    updated: "ಕೊನೆಯ ನವೀಕರಣ",
    na: "ಲಭ್ಯವಿಲ್ಲ",
    pending: "ಬಾಕಿಯಿದೆ",
    progress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    resolved: "ಪರಿಹರಿಸಲಾಗಿದೆ",
    pendingMessage: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ನಮ್ಮ ಸಹಾಯ ತಂಡ ಪರಿಶೀಲಿಸಲು ಕಾಯಲಾಗುತ್ತಿದೆ.",
    progressMessage: "ನಮ್ಮ ಸಹಾಯ ತಂಡ ನಿಮ್ಮ ವಿನಂತಿಯ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ.",
    resolvedMessage: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಪರಿಹರಿಸಲಾಗಿದೆ.",
    loadError: "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  },
};

const translationCache = new Map();

const translateDynamic = async (value, language) => {
  if (!value || language === "en") return value || "";

  const original = String(value);
  const key = `${language}:${original}`;

  if (translationCache.has(key)) {
    return translationCache.get(key);
  }

  const translated = await translateText(original, language, "auto");
  const result = translated || original;

  translationCache.set(key, result);
  return result;
};

function MySupportRequests() {
  const { language } = useLanguage();
  const lang = translations[language] ? language : "en";
  const t = translations[lang];

  const [requests, setRequests] = useState([]);
  const [displayRequests, setDisplayRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSupportRequests();
  }, []);

  useEffect(() => {
    let cancelled = false;

    const translateRequests = async () => {
      if (lang === "en") {
        setDisplayRequests(requests);
        return;
      }

      const translated = await Promise.all(
        requests.map(async (request) => {
          const [category, description] = await Promise.all([
            translateDynamic(request.category, lang),
            translateDynamic(request.description, lang),
          ]);

          return {
            ...request,
            displayCategory: category,
            displayDescription: description,
          };
        })
      );

      if (!cancelled) {
        setDisplayRequests(translated);
      }
    };

    translateRequests();

    return () => {
      cancelled = true;
    };
  }, [requests, lang]);

  const fetchSupportRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/my-support-requests");

      setRequests(response.data.support_requests || []);
    } catch (err) {
      console.error("Support requests error:", err);
      setError(t.loadError);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    if (status === "Pending") return t.pending;
    if (status === "In Progress") return t.progress;
    if (status === "Resolved") return t.resolved;
    return status || t.na;
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (date) => {
    if (!date) return t.na;

    const locale =
      lang === "hi" ? "hi-IN" :
      lang === "kn" ? "kn-IN" : "en-IN";

    return new Date(date).toLocaleString(locale);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-800">
            {t.title}
          </h1>

          <p className="text-gray-600 mt-2">
            {t.subtitle}
          </p>
        </div>

        <div className="flex justify-end mb-6">
          <button
            onClick={fetchSupportRequests}
            disabled={loading}
            className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 disabled:opacity-50 transition"
          >
            {loading ? t.loading : t.refresh}
          </button>
        </div>

        {loading && (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <p className="text-gray-600">
              {t.loadingRequests}
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5">
            <p>{error}</p>

            <button
              onClick={fetchSupportRequests}
              className="mt-3 underline font-semibold"
            >
              {t.tryAgain}
            </button>
          </div>
        )}

        {!loading && !error && requests.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center">
            <div className="text-5xl mb-4">📩</div>

            <h2 className="text-xl font-semibold text-gray-800">
              {t.emptyTitle}
            </h2>

            <p className="text-gray-500 mt-2">
              {t.emptyMessage}
            </p>
          </div>
        )}

        {!loading && !error && displayRequests.length > 0 && (
          <div className="space-y-5">
            {displayRequests.map((request) => (
              <div
                key={request.id}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      {t.request} #{request.id}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      {request.displayCategory || request.category}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold w-fit ${getStatusStyle(request.status)}`}
                  >
                    {getStatusLabel(request.status)}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    {t.yourMessage}
                  </h3>

                  <p className="text-gray-600 bg-gray-50 rounded-lg p-4 whitespace-pre-wrap">
                    {request.displayDescription || request.description}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">
                      {t.submitted}
                    </p>

                    <p className="text-sm font-medium text-gray-700 mt-1">
                      {formatDate(request.created_at)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      {t.updated}
                    </p>

                    <p className="text-sm font-medium text-gray-700 mt-1">
                      {formatDate(request.updated_at)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t pt-4">
                  {request.status === "Pending" && (
                    <p className="text-yellow-700 text-sm">
                      ⏳ {t.pendingMessage}
                    </p>
                  )}

                  {request.status === "In Progress" && (
                    <p className="text-blue-700 text-sm">
                      🔧 {t.progressMessage}
                    </p>
                  )}

                  {request.status === "Resolved" && (
                    <p className="text-green-700 text-sm">
                      ✅ {t.resolvedMessage}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MySupportRequests;
