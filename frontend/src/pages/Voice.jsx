
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

function Voice() {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const [transcript, setTranscript] = useState("");
  const [message, setMessage] = useState("");
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef(null);

  const translations = {
    en: {
      title: "Voice Assistant",
      subtitle: "Manage your farming dashboard using your voice.",
      initial: "Press the microphone and speak a command.",
      listening: "Listening... speak now.",
      unsupported:
        "Voice recognition is not supported in this browser. Try Google Chrome.",
      recognitionError:
        "Could not recognize your voice. Please try again.",
      openCrops: "Opening My Crops...",
      openWeather: "Opening Weather...",
      openMarketplace: "Opening Marketplace...",
      openProfile: "Opening your Profile...",
      openEarnings: "Opening Earnings...",
      openOrders: "Opening Orders...",
      unknown:
        "Command not recognized. Try: Open My Crops, Weather, Marketplace, Profile, Earnings or Orders.",
      youSaid: "You said:",
      trySaying: "Try saying",
      crops: "Open My Crops",
      weather: "Open Weather",
      marketplace: "Open Marketplace",
      profile: "Open Profile",
      earnings: "Open Earnings",
      orders: "Open Orders",
      back: "Go Back",
      chooseLanguage: "Choose language",
      startRecognition: "Start voice recognition",
    },

    hi: {
      title: "वॉइस असिस्टेंट",
      subtitle: "अपनी आवाज़ से खेती का डैशबोर्ड चलाएँ।",
      initial: "माइक्रोफ़ोन दबाएँ और अपना निर्देश बोलें।",
      listening: "सुन रहा है... अब बोलें।",
      unsupported:
        "इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। Google Chrome का उपयोग करें।",
      recognitionError:
        "आपकी आवाज़ पहचान नहीं पाई गई। कृपया फिर कोशिश करें।",
      openCrops: "मेरी फसलें खोली जा रही हैं...",
      openWeather: "मौसम खोला जा रहा है...",
      openMarketplace: "मार्केटप्लेस खोला जा रहा है...",
      openProfile: "आपकी प्रोफ़ाइल खोली जा रही है...",
      openEarnings: "कमाई का पेज खोला जा रहा है...",
      openOrders: "ऑर्डर खोले जा रहे हैं...",
      unknown:
        "निर्देश समझ नहीं आया। मेरी फसलें, मौसम, मार्केटप्लेस, प्रोफ़ाइल, कमाई या ऑर्डर खोलने के लिए बोलें।",
      youSaid: "आपने कहा:",
      trySaying: "ऐसा बोलकर देखें",
      crops: "मेरी फसलें खोलें",
      weather: "मौसम खोलें",
      marketplace: "मार्केटप्लेस खोलें",
      profile: "प्रोफ़ाइल खोलें",
      earnings: "कमाई खोलें",
      orders: "ऑर्डर खोलें",
      back: "वापस जाएँ",
      chooseLanguage: "भाषा चुनें",
      startRecognition: "वॉइस पहचान शुरू करें",
    },

    kn: {
      title: "ಧ್ವನಿ ಸಹಾಯಕ",
      subtitle: "ನಿಮ್ಮ ಧ್ವನಿಯ ಮೂಲಕ ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನಿರ್ವಹಿಸಿ.",
      initial: "ಮೈಕ್ರೋಫೋನ್ ಒತ್ತಿ ಮತ್ತು ಆಜ್ಞೆಯನ್ನು ಮಾತನಾಡಿ.",
      listening: "ಕೇಳಲಾಗುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ.",
      unsupported:
        "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. Google Chrome ಬಳಸಿ.",
      recognitionError:
        "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      openCrops: "ನನ್ನ ಬೆಳೆಗಳನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      openWeather: "ಹವಾಮಾನವನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      openMarketplace: "ಮಾರುಕಟ್ಟೆಯನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      openProfile: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      openEarnings: "ಗಳಿಕೆಗಳನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      openOrders: "ಆರ್ಡರ್‌ಗಳನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...",
      unknown:
        "ಆಜ್ಞೆಯನ್ನು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ನನ್ನ ಬೆಳೆಗಳು, ಹವಾಮಾನ, ಮಾರುಕಟ್ಟೆ, ಪ್ರೊಫೈಲ್, ಗಳಿಕೆಗಳು ಅಥವಾ ಆರ್ಡರ್‌ಗಳನ್ನು ತೆರೆಯಲು ಹೇಳಿ.",
      youSaid: "ನೀವು ಹೇಳಿದ್ದು:",
      trySaying: "ಹೀಗೆ ಹೇಳಿ",
      crops: "ನನ್ನ ಬೆಳೆಗಳನ್ನು ತೆರೆಯಿರಿ",
      weather: "ಹವಾಮಾನ ತೆರೆಯಿರಿ",
      marketplace: "ಮಾರುಕಟ್ಟೆ ತೆರೆಯಿರಿ",
      profile: "ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ",
      earnings: "ಗಳಿಕೆಗಳನ್ನು ತೆರೆಯಿರಿ",
      orders: "ಆರ್ಡರ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ",
      back: "ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
      chooseLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      startRecognition: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ",
    },
  };

  const t = translations[language] || translations.en;

  const voiceLanguage = {
    en: "en-IN",
    hi: "hi-IN",
    kn: "kn-IN",
  };

  const currentVoiceLanguage = voiceLanguage[language] || "en-IN";

  useEffect(() => {
    setMessage(t.initial);
  }, [language]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(t.unsupported);
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const recognition = new SpeechRecognition();

    recognition.lang = currentVoiceLanguage;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setListening(true);
      setMessage(t.listening);
    };

    recognition.onresult = (event) => {
      const recognizedText =
        event.results[0][0].transcript.trim();

      setTranscript(recognizedText);
      handleCommand(recognizedText);
    };

    recognition.onerror = (event) => {
      console.error("Voice recognition error:", event.error);
      setMessage(t.recognitionError);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch (error) {
      console.error("Unable to start recognition:", error);
      setListening(false);
      setMessage(t.recognitionError);
    }
  };

  const handleCommand = (spokenText) => {
    const command = spokenText.toLowerCase().trim();

    // My Crops commands
    if (
      command.includes("my crops") ||
      command.includes("open crops") ||
      command.includes("crops") ||
      command.includes("मेरी फसल") ||
      command.includes("फसलें") ||
      command.includes("फसल") ||
      command.includes("ನನ್ನ ಬೆಳೆ") ||
      command.includes("ಬೆಳೆಗಳು") ||
      command.includes("ಬೆಳೆ")
    ) {
      setMessage(t.openCrops);
      navigate("/my-crops");
    }

    // Weather commands
    else if (
      command.includes("weather") ||
      command.includes("मौसम") ||
      command.includes("ಹವಾಮಾನ")
    ) {
      setMessage(t.openWeather);
      navigate("/weather");
    }

    // Marketplace commands
    else if (
      command.includes("marketplace") ||
      command.includes("market") ||
      command.includes("बाजार") ||
      command.includes("मार्केटप्लेस") ||
      command.includes("ಮಾರುಕಟ್ಟೆ")
    ) {
      setMessage(t.openMarketplace);
      navigate("/add-crop");
    }

    // Profile commands
    else if (
      command.includes("profile") ||
      command.includes("प्रोफाइल") ||
      command.includes("प्रोफ़ाइल") ||
      command.includes("प्रोफाइल खोलें") ||
      command.includes("ಪ್ರೊಫೈಲ್")
    ) {
      setMessage(t.openProfile);
      navigate("/profile");
    }

    // Earnings commands
    else if (
      command.includes("earnings") ||
      command.includes("income") ||
      command.includes("कमाई") ||
      command.includes("आय") ||
      command.includes("ಗಳಿಕೆ") ||
      command.includes("ಆದಾಯ")
    ) {
      setMessage(t.openEarnings);
      navigate("/earnings");
    }

    // Orders commands
    else if (
      command.includes("orders") ||
      command.includes("order") ||
      command.includes("ऑर्डर") ||
      command.includes("आर्डर") ||
      command.includes("ಆರ್ಡರ್")
    ) {
      setMessage(t.openOrders);
      navigate("/orders");
    }

    // Unknown command
    else {
      setMessage(t.unknown);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f2f8f1",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
        color: "#203528",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          background: "#fff",
          padding: "32px",
          borderRadius: 20,
          boxShadow: "0 8px 30px rgba(20,70,40,0.08)",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#398153", fontWeight: "bold" }}>
          FARMCONNECT AI
        </p>

        <h1>{t.title}</h1>

        <p style={{ color: "#718176", lineHeight: 1.7 }}>
          {t.subtitle}
        </p>

        {/* Language Selector */}
        <select
          value={language}
          onChange={(event) => {
            setLanguage(event.target.value);
            setTranscript("");
          }}
          aria-label={t.chooseLanguage}
          style={{
            padding: 12,
            borderRadius: 10,
            border: "1px solid #dce8dc",
            margin: "18px 0",
            width: "100%",
            maxWidth: 300,
          }}
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="kn">Kannada</option>
        </select>

        {/* Microphone Button */}
        <div style={{ margin: "25px 0" }}>
          <button
            type="button"
            onClick={startListening}
            disabled={listening}
            aria-label={t.startRecognition}
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              border: "none",
              background: listening ? "#d97706" : "#176b42",
              color: "#fff",
              fontSize: 38,
              cursor: listening ? "wait" : "pointer",
              boxShadow: "0 8px 20px rgba(23,107,66,0.2)",
            }}
          >
            {listening ? "…" : "🎙️"}
          </button>
        </div>

        {/* Status Message */}
        <p
          role="status"
          aria-live="polite"
          style={{ fontWeight: "bold" }}
        >
          {message}
        </p>

        {/* Recognized Speech */}
        {transcript && (
          <div
            style={{
              marginTop: 20,
              padding: 18,
              background: "#f4f8f3",
              borderRadius: 12,
              textAlign: "left",
            }}
          >
            <strong>{t.youSaid}</strong>
            <p>{transcript}</p>
          </div>
        )}

        {/* Suggested Commands */}
        <div
          style={{
            marginTop: 28,
            padding: 20,
            background: "#f8faf7",
            borderRadius: 12,
            textAlign: "left",
          }}
        >
          <h3>{t.trySaying}</h3>

          <ul style={{ lineHeight: 2 }}>
            <li>{t.crops}</li>
            <li>{t.weather}</li>
            <li>{t.marketplace}</li>
            <li>{t.profile}</li>
            <li>{t.earnings}</li>
            <li>{t.orders}</li>
          </ul>
        </div>

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            marginTop: 24,
            padding: "12px 20px",
            border: "1px solid #dce8dc",
            borderRadius: 10,
            background: "#fff",
            color: "#28553b",
            cursor: "pointer",
          }}
        >
          ← {t.back}
        </button>
      </div>
    </div>
  );
}

export default Voice;
