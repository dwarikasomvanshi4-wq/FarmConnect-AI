
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";
import { useLanguage } from "../i18n/LanguageContext";

const API =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

const translations = {
  en: {
    title: "Forgot Password?",
    subtitle: "Reset your FarmConnect AI account password securely.",
    email: "Email address",
    emailPlaceholder: "Enter your registered email",
    sendOtp: "Send OTP",
    sending: "Sending...",
    verificationOtp: "Verification OTP",
    otpPlaceholder: "Enter the OTP from your email",
    verifyOtp: "Verify OTP",
    verifying: "Verifying...",
    changeEmail: "Change email",
    newPassword: "New password",
    passwordPlaceholder: "Enter your new password",
    resetPassword: "Reset Password",
    resetting: "Resetting...",
    goLogin: "Go to Login",
    remember: "Remembered your password?",
    backLogin: "Back to Login",
    passwordError: "Password must be at least 8 characters long.",
    sendError: "Unable to request OTP.",
    verifyError: "OTP verification failed.",
    resetError: "Password reset failed.",
    connectionError: "Unable to connect to the server.",
  },
  hi: {
    title: "पासवर्ड भूल गए?",
    subtitle: "अपने FarmConnect AI अकाउंट का पासवर्ड सुरक्षित रूप से रीसेट करें।",
    email: "ईमेल पता",
    emailPlaceholder: "अपना रजिस्टर्ड ईमेल दर्ज करें",
    sendOtp: "OTP भेजें",
    sending: "भेजा जा रहा है...",
    verificationOtp: "सत्यापन OTP",
    otpPlaceholder: "अपने ईमेल में प्राप्त OTP दर्ज करें",
    verifyOtp: "OTP सत्यापित करें",
    verifying: "सत्यापित किया जा रहा है...",
    changeEmail: "ईमेल बदलें",
    newPassword: "नया पासवर्ड",
    passwordPlaceholder: "अपना नया पासवर्ड दर्ज करें",
    resetPassword: "पासवर्ड रीसेट करें",
    resetting: "रीसेट किया जा रहा है...",
    goLogin: "लॉगिन पर जाएँ",
    remember: "क्या आपको अपना पासवर्ड याद आ गया?",
    backLogin: "लॉगिन पर वापस जाएँ",
    passwordError: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
    sendError: "OTP का अनुरोध नहीं किया जा सका।",
    verifyError: "OTP सत्यापन विफल हुआ।",
    resetError: "पासवर्ड रीसेट नहीं हो सका।",
    connectionError: "सर्वर से कनेक्ट नहीं हो सका।",
  },
  kn: {
    title: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?",
    subtitle: "ನಿಮ್ಮ FarmConnect AI ಖಾತೆಯ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮರುಹೊಂದಿಸಿ.",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    emailPlaceholder: "ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ",
    sendOtp: "OTP ಕಳುಹಿಸಿ",
    sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    verificationOtp: "ಪರಿಶೀಲನಾ OTP",
    otpPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್‌ನಲ್ಲಿ ಬಂದ OTP ನಮೂದಿಸಿ",
    verifyOtp: "OTP ಪರಿಶೀಲಿಸಿ",
    verifying: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    changeEmail: "ಇಮೇಲ್ ಬದಲಾಯಿಸಿ",
    newPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್",
    passwordPlaceholder: "ನಿಮ್ಮ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
    resetPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
    resetting: "ಮರುಹೊಂದಿಸಲಾಗುತ್ತಿದೆ...",
    goLogin: "ಲಾಗಿನ್‌ಗೆ ಹೋಗಿ",
    remember: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನೆನಪಿದೆಯೇ?",
    backLogin: "ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    passwordError: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.",
    sendError: "OTP ವಿನಂತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    verifyError: "OTP ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ.",
    resetError: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    connectionError: "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
  },
};

export default function ForgotPassword() {
  const { language } = useLanguage();

  const lang = translations[language] ? language : "en";
  const t = translations[lang];

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendOtp(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/request-password-reset-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(t.sendError);
      }

      setMessage(data.message || t.sendOtp);
      setStep(2);
    } catch (err) {
      setError(
        err.message === t.sendError
          ? err.message
          : t.connectionError
      );
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/verify-password-reset-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(t.verifyError);
      }

      setMessage(data.message || t.verifyOtp);
      setStep(3);
    } catch (err) {
      setError(
        err.message === t.verifyError
          ? err.message
          : t.connectionError
      );
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword.length < 8) {
      setError(t.passwordError);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(t.resetError);
      }

      setMessage(data.message || t.resetPassword);
      setStep(4);
      setOtp("");
      setNewPassword("");
    } catch (err) {
      setError(
        err.message === t.resetError
          ? err.message
          : t.connectionError
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <div className="forgot-icon">🔐</div>

        <h1>{t.title}</h1>

        <p className="forgot-subtitle">{t.subtitle}</p>

        <div className="forgot-progress">
          <span className={step >= 1 ? "active" : ""}>1</span>
          <span className={step >= 2 ? "active" : ""}>2</span>
          <span className={step >= 3 ? "active" : ""}>3</span>
        </div>

        {message && (
          <div className="forgot-success">{message}</div>
        )}

        {error && (
          <div className="forgot-error">{error}</div>
        )}

        {step === 1 && (
          <form onSubmit={sendOtp}>
            <label>{t.email}</label>

            <input
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? t.sending : t.sendOtp}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={verifyOtp}>
            <label>{t.verificationOtp}</label>

            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder={t.otpPlaceholder}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? t.verifying : t.verifyOtp}
            </button>

            <button
              type="button"
              className="forgot-secondary"
              onClick={() => {
                setStep(1);
                setOtp("");
                setError("");
                setMessage("");
              }}
            >
              {t.changeEmail}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={resetPassword}>
            <label>{t.newPassword}</label>

            <input
              type="password"
              autoComplete="new-password"
              placeholder={t.passwordPlaceholder}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={8}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? t.resetting : t.resetPassword}
            </button>
          </form>
        )}

        {step === 4 && (
          <Link className="forgot-login-link" to="/login">
            {t.goLogin}
          </Link>
        )}

        {step !== 4 && (
          <p className="forgot-back">
            {t.remember}{" "}
            <Link to="/login">{t.backLogin}</Link>
          </p>
        )}
      </div>
    </div>
  );
}
