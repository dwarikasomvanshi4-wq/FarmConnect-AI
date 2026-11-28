
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageCircle,
  Send,
  RefreshCw,
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    title: "FarmConnect Chat",
    buyer: "Buyer",
    buyerUnavailable: "Buyer details unavailable",
    messages: "Messages",
    refresh: "Refresh messages",
    loading: "Loading messages...",
    noMessages: "No messages yet",
    start: "Start a conversation with the buyer.",
    placeholder: "Type your reply...",
    sending: "Sending...",
    send: "Send",
    loadError: "Unable to load messages.",
    sendError: "Unable to send message.",
    attachment: "Shared attachment",
    back: "Go back",
  },
  hi: {
    title: "फार्मकनेक्ट चैट",
    buyer: "खरीदार",
    buyerUnavailable: "खरीदार की जानकारी उपलब्ध नहीं है",
    messages: "संदेश",
    refresh: "संदेश रीफ्रेश करें",
    loading: "संदेश लोड हो रहे हैं...",
    noMessages: "अभी कोई संदेश नहीं है",
    start: "खरीदार के साथ बातचीत शुरू करें।",
    placeholder: "अपना जवाब लिखें...",
    sending: "भेजा जा रहा है...",
    send: "भेजें",
    loadError: "संदेश लोड नहीं हो सके।",
    sendError: "संदेश नहीं भेजा जा सका।",
    attachment: "साझा किया गया अटैचमेंट",
    back: "वापस जाएँ",
  },
  kn: {
    title: "ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ಚಾಟ್",
    buyer: "ಖರೀದಿದಾರ",
    buyerUnavailable: "ಖರೀದಿದಾರರ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
    messages: "ಸಂದೇಶಗಳು",
    refresh: "ಸಂದೇಶಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ",
    loading: "ಸಂದೇಶಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
    noMessages: "ಇನ್ನೂ ಯಾವುದೇ ಸಂದೇಶಗಳಿಲ್ಲ",
    start: "ಖರೀದಿದಾರರೊಂದಿಗೆ ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಿ.",
    placeholder: "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಬರೆಯಿರಿ...",
    sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    send: "ಕಳುಹಿಸಿ",
    loadError: "ಸಂದೇಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    sendError: "ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    attachment: "ಹಂಚಿಕೊಂಡ ಲಗತ್ತು",
    back: "ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
  },
};

function FarmerChat() {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { language } = useLanguage();

  const lang = translations[language] ? language : "en";
  const t = translations[lang];

  const order = location.state?.order;

  const farmerEmail =
    location.state?.farmerEmail ||
    sessionStorage.getItem("userEmail") ||
    sessionStorage.getItem("email");

  const buyerEmail = order?.buyer_email || "";

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const loadMessages = useCallback(async () => {
    if (!farmerEmail || !orderId) {
      setLoading(false);
      return;
    }

    try {
      const res = await api.get(`/order-messages/${orderId}`, {
        params: { email: farmerEmail },
      });

      setMessages(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      console.error("Error loading farmer chat:", err);
      setError(err.response?.data?.error || t.loadError);
    } finally {
      setLoading(false);
    }
  }, [farmerEmail, orderId, t.loadError]);

  useEffect(() => {
    loadMessages();

    const interval = setInterval(loadMessages, 3000);

    return () => clearInterval(interval);
  }, [loadMessages]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const messageText = message.trim();

    if (!messageText || !farmerEmail || !buyerEmail) return;

    try {
      setSending(true);
      setError("");

      await api.post("/send-message", {
        order_id: Number(orderId),
        sender_email: farmerEmail,
        receiver_email: buyerEmail,
        message: messageText,
        image_url: "",
      });

      setMessage("");
      await loadMessages();
    } catch (err) {
      console.error("Error sending farmer message:", err);
      setError(err.response?.data?.error || t.sendError);
    } finally {
      setSending(false);
    }
  };

  const dateLocale =
    lang === "hi" ? "hi-IN" : lang === "kn" ? "kn-IN" : "en-IN";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-green-700 text-white px-5 py-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-green-600"
            aria-label={t.back}
          >
            <ArrowLeft size={22} />
          </button>

          <div className="bg-white/20 p-2 rounded-full">
            <MessageCircle size={23} />
          </div>

          <div className="min-w-0">
            <h1 className="font-bold text-lg">{t.title}</h1>

            <p className="text-sm text-green-100 truncate">
              Order #{orderId} · {order?.crop_name || t.buyer}
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-4 flex flex-col">
        <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <p className="text-sm text-gray-500">{t.buyer}</p>

          <p className="font-semibold text-gray-800 break-all">
            {buyerEmail || t.buyerUnavailable}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-3"
          >
            {error}
          </div>
        )}

        <section className="flex-1 bg-white rounded-2xl shadow-sm p-4 min-h-80">
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h2 className="font-bold text-gray-800">{t.messages}</h2>

            <button
              onClick={loadMessages}
              className="text-green-700 hover:text-green-900"
              title={t.refresh}
              aria-label={t.refresh}
            >
              <RefreshCw size={18} />
            </button>
          </div>

          {loading ? (
            <p className="text-center text-gray-500 py-10">
              {t.loading}
            </p>
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle
                size={42}
                className="mx-auto text-gray-300"
              />

              <p className="font-semibold text-gray-600 mt-3">
                {t.noMessages}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {t.start}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((item) => {
                const isFarmer =
                  item.sender_email?.toLowerCase() ===
                  farmerEmail?.toLowerCase();

                return (
                  <div
                    key={item.id}
                    className={`flex ${
                      isFarmer ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        isFarmer
                          ? "bg-green-600 text-white rounded-br-sm"
                          : "bg-gray-100 text-gray-800 rounded-bl-sm"
                      }`}
                    >
                      {item.message && (
                        <p className="whitespace-pre-wrap break-words">
                          {item.message}
                        </p>
                      )}

                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={t.attachment}
                          className="max-w-full rounded-lg mt-2"
                        />
                      )}

                      <p
                        className={`text-xs mt-2 ${
                          isFarmer
                            ? "text-green-100"
                            : "text-gray-400"
                        }`}
                      >
                        {item.created_at
                          ? new Date(item.created_at).toLocaleString(
                              dateLocale
                            )
                          : ""}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <form
          onSubmit={sendMessage}
          className="bg-white rounded-2xl shadow-sm p-3 mt-4 flex gap-2"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="submit"
            disabled={
              sending ||
              !message.trim() ||
              !buyerEmail ||
              !farmerEmail
            }
            className="bg-green-700 hover:bg-green-800 text-white px-5 rounded-xl disabled:opacity-50 flex items-center gap-2"
          >
            <Send size={18} />

            <span className="hidden sm:inline">
              {sending ? t.sending : t.send}
            </span>
          </button>
        </form>
      </main>
    </div>
  );
}

export default FarmerChat;
