
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import { translateText } from "../services/translationService";

function Support() {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const translations = {
    en: {
      title: "Support Center",
      subtitle:
        "Need help using FarmConnect AI? Report a problem, ask a question, or share your suggestions with us.",
      formTitle: "Submit a Support Request",
      name: "Full Name",
      namePlaceholder: "Enter your name",
      email: "Email Address",
      emailPlaceholder: "Enter your email",
      userType: "I am a",
      selectUser: "Select user type",
      farmer: "Farmer",
      buyer: "Buyer",
      other: "Other",
      category: "Issue Category",
      selectIssue: "Select an issue",
      login: "Login / Registration Issues",
      crop: "Crop Listing Issues",
      payment: "Payment Problems",
      orders: "Order Related Issues",
      technical: "Technical Issues",
      feedback: "Suggestions / Feedback",
      description: "Describe Your Issue",
      descriptionPlaceholder:
        "Please explain your problem in detail...",
      submit: "Submit Support Request",
      submitting: "Submitting...",
      back: "Go Back",
      success:
        "Your support request has been submitted successfully!",
      error:
        "Unable to submit your support request. Please try again.",
      chooseLanguage: "Choose language",
    },

    hi: {
      title: "सहायता केंद्र",
      subtitle:
        "FarmConnect AI का उपयोग करने में मदद चाहिए? अपनी समस्या बताएँ, प्रश्न पूछें या सुझाव साझा करें।",
      formTitle: "सहायता अनुरोध भेजें",
      name: "पूरा नाम",
      namePlaceholder: "अपना नाम दर्ज करें",
      email: "ईमेल पता",
      emailPlaceholder: "अपना ईमेल दर्ज करें",
      userType: "मैं हूँ",
      selectUser: "उपयोगकर्ता का प्रकार चुनें",
      farmer: "किसान",
      buyer: "खरीदार",
      other: "अन्य",
      category: "समस्या की श्रेणी",
      selectIssue: "समस्या चुनें",
      login: "लॉगिन / पंजीकरण संबंधी समस्याएँ",
      crop: "फसल सूची संबंधी समस्याएँ",
      payment: "भुगतान संबंधी समस्याएँ",
      orders: "ऑर्डर संबंधी समस्याएँ",
      technical: "तकनीकी समस्याएँ",
      feedback: "सुझाव / प्रतिक्रिया",
      description: "अपनी समस्या बताएँ",
      descriptionPlaceholder:
        "कृपया अपनी समस्या विस्तार से समझाएँ...",
      submit: "सहायता अनुरोध भेजें",
      submitting: "भेजा जा रहा है...",
      back: "वापस जाएँ",
      success:
        "आपका सहायता अनुरोध सफलतापूर्वक भेज दिया गया है!",
      error:
        "आपका सहायता अनुरोध भेजने में समस्या हुई। कृपया फिर कोशिश करें।",
      chooseLanguage: "भाषा चुनें",
    },

    kn: {
      title: "ಸಹಾಯ ಕೇಂದ್ರ",
      subtitle:
        "FarmConnect AI ಬಳಸಲು ಸಹಾಯ ಬೇಕೇ? ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ, ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ನಿಮ್ಮ ಸಲಹೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
      formTitle: "ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      email: "ಇಮೇಲ್ ವಿಳಾಸ",
      emailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
      userType: "ನಾನು",
      selectUser: "ಬಳಕೆದಾರರ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      farmer: "ರೈತ",
      buyer: "ಖರೀದಿದಾರ",
      other: "ಇತರೆ",
      category: "ಸಮಸ್ಯೆಯ ವರ್ಗ",
      selectIssue: "ಸಮಸ್ಯೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      login: "ಲಾಗಿನ್ / ನೋಂದಣಿ ಸಮಸ್ಯೆಗಳು",
      crop: "ಬೆಳೆ ಪಟ್ಟಿ ಸಮಸ್ಯೆಗಳು",
      payment: "ಪಾವತಿ ಸಮಸ್ಯೆಗಳು",
      orders: "ಆರ್ಡರ್ ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳು",
      technical: "ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳು",
      feedback: "ಸಲಹೆಗಳು / ಪ್ರತಿಕ್ರಿಯೆ",
      description: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ",
      descriptionPlaceholder:
        "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ವಿವರವಾಗಿ ತಿಳಿಸಿ...",
      submit: "ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
      submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...",
      back: "ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
      success:
        "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
      error:
        "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      chooseLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    },
  };

  const t = translations[language] || translations.en;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    userType: "",
    category: "",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const getTranslatedMessage = async (serverMessage, fallback) => {
    if (!serverMessage) return fallback;

    try {
      return (
        (await translateText(serverMessage, language, "auto")) ||
        fallback
      );
    } catch (error) {
      console.error("Support message translation error:", error);
      return fallback;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await api.post("/support", formData);

      setSuccess(true);

      const serverMessage = response.data.message;

      setMessage(
        serverMessage
          ? await getTranslatedMessage(serverMessage, t.success)
          : t.success
      );

      setFormData({
        name: "",
        email: "",
        userType: "",
        category: "",
        description: "",
      });
    } catch (error) {
      console.error("Support submission error:", error);

      setSuccess(false);

      const serverMessage = error.response?.data?.message;

      setMessage(
        serverMessage
          ? await getTranslatedMessage(serverMessage, t.error)
          : t.error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        {/* Language Selector */}
        <div className="mb-6 flex justify-end">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label={t.chooseLanguage}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-500"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="kn">ಕನ್ನಡ (Kannada)</option>
          </select>
        </div>

        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mb-3 text-4xl">🛠️</div>

          <h1 className="text-2xl font-bold text-gray-800 sm:text-4xl">
            {t.title}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Support Form */}
        <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8">
          <h2 className="mb-6 text-xl font-semibold text-gray-800">
            {t.formTitle}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="support-name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                {t.name}
              </label>

              <input
                id="support-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                required
                disabled={loading}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="support-email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                {t.email}
              </label>

              <input
                id="support-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t.emailPlaceholder}
                required
                disabled={loading}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
              />
            </div>

            {/* User Type */}
            <div>
              <label
                htmlFor="support-user-type"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                {t.userType}
              </label>

              <select
                id="support-user-type"
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
              >
                <option value="">{t.selectUser}</option>
                <option value="Farmer">{t.farmer}</option>
                <option value="Buyer">{t.buyer}</option>
                <option value="Other">{t.other}</option>
              </select>
            </div>

            {/* Issue Category */}
            <div>
              <label
                htmlFor="support-category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                {t.category}
              </label>

              <select
                id="support-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
              >
                <option value="">{t.selectIssue}</option>
                <option value="Login/Register">{t.login}</option>
                <option value="Crop Listing">{t.crop}</option>
                <option value="Payment">{t.payment}</option>
                <option value="Orders">{t.orders}</option>
                <option value="Technical">{t.technical}</option>
                <option value="Feedback">{t.feedback}</option>
                <option value="Other">{t.other}</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="support-description"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                {t.description}
              </label>

              <textarea
                id="support-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder={t.descriptionPlaceholder}
                rows={5}
                required
                disabled={loading}
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
              />
            </div>

            {/* Status Message */}
            {message && (
              <div
                role={success ? "status" : "alert"}
                className={`rounded-lg border p-4 text-sm ${
                  success
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {loading ? t.submitting : t.submit}
            </button>
          </form>

          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-5 w-full rounded-lg border border-gray-300 py-3 font-medium text-gray-600 transition hover:bg-gray-100"
          >
            ← {t.back}
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Support;
