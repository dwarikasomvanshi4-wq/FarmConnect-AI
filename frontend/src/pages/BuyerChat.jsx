
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageCircle,
  Send,
  RefreshCw,
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    chat: "FarmConnect Chat",
    farmer: "Farmer",
    farmerUnavailable: "Farmer details unavailable",
    messages: "Messages",
    refresh: "Refresh messages",
    loading: "Loading messages...",
    noMessages: "No messages yet",
    startConversation: "Start a conversation with the farmer.",
    typeMessage: "Type your message...",
    send: "Send",
    sending: "Sending...",
    unableLoad: "Unable to load messages.",
    unableSend: "Unable to send message.",
    attachment: "Shared attachment",
  },

  hi: {
    chat: "FarmConnect चैट",
    farmer: "किसान",
    farmerUnavailable: "किसान की जानकारी उपलब्ध नहीं है",
    messages: "संदेश",
    refresh: "संदेश रीफ़्रेश करें",
    loading: "संदेश लोड हो रहे हैं...",
    noMessages: "अभी तक कोई संदेश नहीं है",
    startConversation: "किसान के साथ बातचीत शुरू करें।",
    typeMessage: "अपना संदेश लिखें...",
    send: "भेजें",
    sending: "भेजा जा रहा है...",
    unableLoad: "संदेश लोड नहीं हो सके।",
    unableSend: "संदेश नहीं भेजा जा सका।",
    attachment: "साझा किया गया अटैचमेंट",
  },

  kn: {
    chat: "FarmConnect ಚಾಟ್",
    farmer: "ರೈತರು",
    farmerUnavailable: "ರೈತರ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ",
    messages: "ಸಂದೇಶಗಳು",
    refresh: "ಸಂದೇಶಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ",
    loading: "ಸಂದೇಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    noMessages: "ಇನ್ನೂ ಯಾವುದೇ ಸಂದೇಶಗಳಿಲ್ಲ",
    startConversation: "ರೈತರೊಂದಿಗೆ ಸಂಭಾಷಣೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ.",
    typeMessage: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ...",
    send: "ಕಳುಹಿಸಿ",
    sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    unableLoad: "ಸಂದೇಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    unableSend: "ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    attachment: "ಹಂಚಿಕೊಂಡ ಲಗತ್ತು",
  },
};

function BuyerChat() {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { language } = useLanguage();

  const currentLanguage = translations[language] ? language : "en";
  const ui = translations[currentLanguage];

  const order = location.state?.order;

  const buyerEmail =
    location.state?.buyerEmail ||
    sessionStorage.getItem("userEmail") ||
    sessionStorage.getItem("email");

  const farmerEmail = order?.farmer_email || "";

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const loadMessages = useCallback(async () => {
    if (!buyerEmail || !orderId) return;

    try {
      const res = await api.get(
        `/order-messages/${orderId}`,
        {
          params: { email: buyerEmail },
        }
      );

      setMessages(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      console.error("Error loading chat:", err);

      setError(
        err.response?.data?.error || ui.unableLoad
      );
    } finally {
      setLoading(false);
    }
  }, [buyerEmail, orderId, ui.unableLoad]);

  useEffect(() => {
    loadMessages();

    const interval = setInterval(loadMessages, 3000);

    return () => clearInterval(interval);
  }, [loadMessages]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const messageText = message.trim();

    if (!messageText || !buyerEmail || !farmerEmail) return;

    try {
      setSending(true);

      await api.post("/send-message", {
        order_id: Number(orderId),
        sender_email: buyerEmail,
        receiver_email: farmerEmail,
        message: messageText,
        image_url: "",
      });

      setMessage("");
      await loadMessages();
    } catch (err) {
      console.error("Error sending message:", err);

      setError(
        err.response?.data?.error || ui.unableSend
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-green-700 text-white px-5 py-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-green-600"
            aria-label="Go back"
          >
            <ArrowLeft size={22} />
          </button>

          <div className="bg-white/20 p-2 rounded-full">
            <MessageCircle size={23} />
          </div>

          <div className="min-w-0">
            <h1 className="font-bold text-lg">
              {ui.chat}
            </h1>

            <p className="text-sm text-green-100 truncate">
              Order #{orderId} · {order?.crop_name || ui.farmer}
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-4 flex flex-col">
        <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <p className="text-sm text-gray-500">
            {ui.farmer}
          </p>

          <p className="font-semibold text-gray-800 break-all">
            {farmerEmail || ui.farmerUnavailable}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-3">
            {error}
          </div>
        )}

        <section className="flex-1 bg-white rounded-2xl shadow-sm p-4 min-h-80">
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h2 className="font-bold text-gray-800">
              {ui.messages}
            </h2>

            <button
              onClick={loadMessages}
              className="text-green-700 hover:text-green-900"
              title={ui.refresh}
              aria-label={ui.refresh}
            >
              <RefreshCw size={18} />
            </button>
          </div>

          {loading ? (
            <p className="text-center text-gray-500 py-10">
              {ui.loading}
            </p>
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle
                size={42}
                className="mx-auto text-gray-300"
              />

              <p className="font-semibold text-gray-600 mt-3">
                {ui.noMessages}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {ui.startConversation}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((item) => {
                const isBuyer =
                  item.sender_email?.toLowerCase() ===
                  buyerEmail?.toLowerCase();

                return (
                  <div
                    key={item.id}
                    className={`flex ${
                      isBuyer ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        isBuyer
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
                          alt={ui.attachment}
                          className="max-w-full rounded-lg mt-2"
                        />
                      )}

                      <p
                        className={`text-xs mt-2 ${
                          isBuyer
                            ? "text-green-100"
                            : "text-gray-400"
                        }`}
                      >
                        {item.created_at
                          ? new Date(item.created_at).toLocaleString(
                              currentLanguage === "hi"
                                ? "hi-IN"
                                : currentLanguage === "kn"
                                ? "kn-IN"
                                : "en-IN"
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
            placeholder={ui.typeMessage}
            className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="submit"
            disabled={sending || !message.trim() || !farmerEmail}
            className="bg-green-700 hover:bg-green-800 text-white px-5 rounded-xl disabled:opacity-50 flex items-center gap-2"
          >
            <Send size={18} />

            <span className="hidden sm:inline">
              {sending ? ui.sending : ui.send}
            </span>
          </button>
        </form>
      </main>
    </div>
  );
}

export default BuyerChat;
