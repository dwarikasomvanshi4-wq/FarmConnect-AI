
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  MessageSquare,
  RefreshCw,
  Send,
  CircleHelp,
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    back: "Back to Dashboard",
    title: "Help & Support",
    subtitle: "We're here to help you with FarmConnect AI.",
    submitTitle: "Submit a Support Request",
    name: "Full Name",
    namePlaceholder: "Enter your name",
    email: "Email Address",
    emailPlaceholder: "Enter your email",
    userType: "User Type",
    selectUser: "Select user type",
    farmer: "Farmer",
    buyer: "Buyer",
    other: "Other",
    category: "Issue Category",
    selectIssue: "Select an issue",
    loginIssue: "Login / Registration Issues",
    cropIssue: "Crop Listing Issues",
    paymentIssue: "Payment Problems",
    orderIssue: "Order Related Issues",
    technicalIssue: "Technical Issues",
    feedback: "Suggestions / Feedback",
    description: "Describe Your Issue",
    descriptionPlaceholder: "Please explain your problem in detail...",
    submitting: "Submitting...",
    submit: "Submit Support Request",
    submitSuccess: "Your support request has been submitted successfully!",
    submitError: "Unable to submit your support request. Please try again.",
    contact: "Contact Us",
    contactText: "You can also contact our team directly by email. We'll do our best to assist you.",
    emailSupport: "Email Support",
    tip: "Tip",
    tipText: "Submit a support request to track your issue directly from this page.",
    myRequests: "My Support Requests",
    track: "Track your queries and their latest status.",
    loading: "Loading...",
    refresh: "Refresh Requests",
    loadingRequests: "Loading your support requests...",
    loadError: "Unable to load your support requests.",
    tryAgain: "Try Again",
    noRequests: "No Support Requests Yet",
    noRequestsText: "Any support requests you submit will appear here.",
    request: "Request",
    yourMessage: "Your Message",
    submittedOn: "Submitted On",
    updatedOn: "Last Updated",
    pending: "Pending",
    inProgress: "In Progress",
    resolved: "Resolved",
    pendingMessage: "Your request is waiting to be reviewed by our support team.",
    progressMessage: "Our support team is currently working on your request.",
    resolvedMessage: "Your request has been resolved.",
    na: "N/A",
  },
  hi: {
    back: "डैशबोर्ड पर वापस जाएँ",
    title: "सहायता और समर्थन",
    subtitle: "हम FarmConnect AI में आपकी सहायता के लिए यहाँ हैं।",
    submitTitle: "सहायता अनुरोध भेजें",
    name: "पूरा नाम",
    namePlaceholder: "अपना नाम दर्ज करें",
    email: "ईमेल पता",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    userType: "उपयोगकर्ता का प्रकार",
    selectUser: "उपयोगकर्ता का प्रकार चुनें",
    farmer: "किसान",
    buyer: "खरीदार",
    other: "अन्य",
    category: "समस्या की श्रेणी",
    selectIssue: "समस्या चुनें",
    loginIssue: "लॉगिन / पंजीकरण संबंधी समस्याएँ",
    cropIssue: "फसल सूची संबंधी समस्याएँ",
    paymentIssue: "भुगतान संबंधी समस्याएँ",
    orderIssue: "ऑर्डर संबंधी समस्याएँ",
    technicalIssue: "तकनीकी समस्याएँ",
    feedback: "सुझाव / प्रतिक्रिया",
    description: "अपनी समस्या बताएँ",
    descriptionPlaceholder: "कृपया अपनी समस्या विस्तार से बताएँ...",
    submitting: "जमा किया जा रहा है...",
    submit: "सहायता अनुरोध जमा करें",
    submitSuccess: "आपका सहायता अनुरोध सफलतापूर्वक जमा हो गया है!",
    submitError: "अनुरोध जमा नहीं हो सका। कृपया पुनः प्रयास करें।",
    contact: "हमसे संपर्क करें",
    contactText: "आप हमारी टीम से सीधे ईमेल द्वारा भी संपर्क कर सकते हैं। हम आपकी सहायता करने की पूरी कोशिश करेंगे।",
    emailSupport: "ईमेल सहायता",
    tip: "सुझाव",
    tipText: "अपनी समस्या की स्थिति देखने के लिए इस पेज से सहायता अनुरोध जमा करें।",
    myRequests: "मेरे सहायता अनुरोध",
    track: "अपने अनुरोध और उनकी नवीनतम स्थिति देखें।",
    loading: "लोड हो रहा है...",
    refresh: "अनुरोध रीफ्रेश करें",
    loadingRequests: "आपके सहायता अनुरोध लोड हो रहे हैं...",
    loadError: "आपके सहायता अनुरोध लोड नहीं हो सके।",
    tryAgain: "पुनः प्रयास करें",
    noRequests: "अभी कोई सहायता अनुरोध नहीं है",
    noRequestsText: "आपके द्वारा जमा किए गए सहायता अनुरोध यहाँ दिखाई देंगे।",
    request: "अनुरोध",
    yourMessage: "आपका संदेश",
    submittedOn: "जमा करने की तारीख",
    updatedOn: "अंतिम अपडेट",
    pending: "लंबित",
    inProgress: "प्रगति पर",
    resolved: "हल हो गया",
    pendingMessage: "आपका अनुरोध हमारी सहायता टीम द्वारा समीक्षा की प्रतीक्षा में है।",
    progressMessage: "हमारी सहायता टीम आपके अनुरोध पर काम कर रही है।",
    resolvedMessage: "आपकी समस्या हल कर दी गई है।",
    na: "उपलब्ध नहीं",
  },
  kn: {
    back: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    title: "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",
    subtitle: "FarmConnect AI ನಲ್ಲಿ ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾವು ಇಲ್ಲಿದ್ದೇವೆ.",
    submitTitle: "ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
    name: "ಪೂರ್ಣ ಹೆಸರು",
    namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    emailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
    userType: "ಬಳಕೆದಾರರ ಪ್ರಕಾರ",
    selectUser: "ಬಳಕೆದಾರರ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    farmer: "ರೈತ",
    buyer: "ಖರೀದಿದಾರ",
    other: "ಇತರೆ",
    category: "ಸಮಸ್ಯೆಯ ವರ್ಗ",
    selectIssue: "ಸಮಸ್ಯೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    loginIssue: "ಲಾಗಿನ್ / ನೋಂದಣಿ ಸಮಸ್ಯೆಗಳು",
    cropIssue: "ಬೆಳೆ ಪಟ್ಟಿ ಸಮಸ್ಯೆಗಳು",
    paymentIssue: "ಪಾವತಿ ಸಮಸ್ಯೆಗಳು",
    orderIssue: "ಆರ್ಡರ್ ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳು",
    technicalIssue: "ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳು",
    feedback: "ಸಲಹೆಗಳು / ಪ್ರತಿಕ್ರಿಯೆ",
    description: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ",
    descriptionPlaceholder: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ವಿವರವಾಗಿ ತಿಳಿಸಿ...",
    submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...",
    submit: "ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
    submitSuccess: "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
    submitError: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    contact: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    contactText: "ನೀವು ನಮ್ಮ ತಂಡವನ್ನು ನೇರವಾಗಿ ಇಮೇಲ್ ಮೂಲಕವೂ ಸಂಪರ್ಕಿಸಬಹುದು. ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾವು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.",
    emailSupport: "ಇಮೇಲ್ ಸಹಾಯ",
    tip: "ಸಲಹೆ",
    tipText: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯ ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಯಲು ಈ ಪುಟದಿಂದ ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ.",
    myRequests: "ನನ್ನ ಸಹಾಯ ವಿನಂತಿಗಳು",
    track: "ನಿಮ್ಮ ವಿನಂತಿಗಳು ಮತ್ತು ಅವುಗಳ ಇತ್ತೀಚಿನ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    refresh: "ವಿನಂತಿಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ",
    loadingRequests: "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
    loadError: "ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    noRequests: "ಇನ್ನೂ ಯಾವುದೇ ಸಹಾಯ ವಿನಂತಿಗಳಿಲ್ಲ",
    noRequestsText: "ನೀವು ಸಲ್ಲಿಸಿದ ಸಹಾಯ ವಿನಂತಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    request: "ವಿನಂತಿ",
    yourMessage: "ನಿಮ್ಮ ಸಂದೇಶ",
    submittedOn: "ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ",
    updatedOn: "ಕೊನೆಯ ನವೀಕರಣ",
    pending: "ಬಾಕಿಯಿದೆ",
    inProgress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    resolved: "ಪರಿಹರಿಸಲಾಗಿದೆ",
    pendingMessage: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ನಮ್ಮ ಸಹಾಯ ತಂಡ ಪರಿಶೀಲಿಸಲು ಕಾಯುತ್ತಿದೆ.",
    progressMessage: "ನಮ್ಮ ಸಹಾಯ ತಂಡವು ನಿಮ್ಮ ವಿನಂತಿಯ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ.",
    resolvedMessage: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಪರಿಹರಿಸಲಾಗಿದೆ.",
    na: "ಲಭ್ಯವಿಲ್ಲ",
  },
};

function HelpSupport() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const lang = translations[language] ? language : "en";
  const t = translations[lang];

  const dateLocale =
    lang === "hi" ? "hi-IN" : lang === "kn" ? "kn-IN" : "en-IN";

  const userName = sessionStorage.getItem("userName") || "";
  const userEmail = sessionStorage.getItem("userEmail") || "";
  const userRole = sessionStorage.getItem("userRole") || "";

  const dashboardPath =
    userRole.toLowerCase() === "buyer"
      ? "/buyer-dashboard"
      : "/farmer-dashboard";

  const [formData, setFormData] = useState({
    name: userName,
    email: userEmail,
    userType:
      userRole.charAt(0).toUpperCase() +
      userRole.slice(1).toLowerCase(),
    category: "",
    description: "",
  });

  const [requests, setRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [requestError, setRequestError] = useState("");

  const fetchRequests = useCallback(async () => {
    try {
      setLoadingRequests(true);
      setRequestError("");

      const response = await api.get("/my-support-requests");

      setRequests(response.data.support_requests || []);
    } catch (error) {
      console.error("Error loading support requests:", error);
      setRequestError(t.loadError);
    } finally {
      setLoadingRequests(false);
    }
  }, [t.loadError]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setMessage("");
    setSuccess(false);

    try {
      await api.post("/support", formData);

      setSuccess(true);
      setMessage(t.submitSuccess);

      setFormData((previous) => ({
        ...previous,
        category: "",
        description: "",
      }));

      await fetchRequests();
    } catch (error) {
      console.error("Error submitting support request:", error);
      setSuccess(false);
      setMessage(t.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "Pending":
        return t.pending;
      case "In Progress":
        return t.inProgress;
      case "Resolved":
        return t.resolved;
      default:
        return status || t.na;
    }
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

  const getStatusMessage = (status) => {
    switch (status) {
      case "Pending":
        return t.pendingMessage;
      case "In Progress":
        return t.progressMessage;
      case "Resolved":
        return t.resolvedMessage;
      default:
        return "";
    }
  };

  const getCategoryLabel = (category) => {
    const categories = {
      "Login/Register": t.loginIssue,
      "Crop Listing": t.cropIssue,
      Payment: t.paymentIssue,
      Orders: t.orderIssue,
      Technical: t.technicalIssue,
      Feedback: t.feedback,
      Other: t.other,
    };

    return categories[category] || category;
  };

  const getUserTypeLabel = (type) => {
    if (type === "Farmer") return t.farmer;
    if (type === "Buyer") return t.buyer;
    if (type === "Other") return t.other;
    return type;
  };

  const contactEmails = [
    "dwarikasomvanshi4@gmail.com",
    "ambikaswamy9353@gmail.com",
    "aratijadhav710@gmail.com",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">

        <div className="mb-8">
          <button
            onClick={() => navigate(dashboardPath)}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-green-700 transition hover:text-green-900"
          >
            <ArrowLeft size={18} />
            {t.back}
          </button>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-800">
              <CircleHelp size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                {t.title}
              </h1>

              <p className="mt-1 text-sm text-gray-600 sm:text-base">
                {t.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">

              <div className="mb-6 flex items-center gap-3">
                <MessageSquare className="text-green-700" size={24} />

                <h2 className="text-xl font-bold text-gray-800">
                  {t.submitTitle}
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {t.name}
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    placeholder={t.namePlaceholder}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {t.email}
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    placeholder={t.emailPlaceholder}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {t.userType}
                  </label>

                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  >
                    <option value="">{t.selectUser}</option>
                    <option value="Farmer">{t.farmer}</option>
                    <option value="Buyer">{t.buyer}</option>
                    <option value="Other">{t.other}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {t.category}
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  >
                    <option value="">{t.selectIssue}</option>
                    <option value="Login/Register">{t.loginIssue}</option>
                    <option value="Crop Listing">{t.cropIssue}</option>
                    <option value="Payment">{t.paymentIssue}</option>
                    <option value="Orders">{t.orderIssue}</option>
                    <option value="Technical">{t.technicalIssue}</option>
                    <option value="Feedback">{t.feedback}</option>
                    <option value="Other">{t.other}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {t.description}
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    rows={5}
                    placeholder={t.descriptionPlaceholder}
                    className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                {message && (
                  <div
                    role="alert"
                    className={`rounded-lg border p-4 text-sm ${
                      success
                        ? "border-green-200 bg-green-50 text-green-800"
                        : "border-red-200 bg-red-50 text-red-800"
                    }`}
                  >
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  <Send size={18} />
                  {submitting ? t.submitting : t.submit}
                </button>

              </form>
            </div>
          </div>

          <div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-5 flex items-center gap-3">
                <Mail className="text-green-700" size={24} />

                <h2 className="text-xl font-bold text-gray-800">
                  {t.contact}
                </h2>
              </div>

              <p className="mb-5 text-sm leading-6 text-gray-600">
                {t.contactText}
              </p>

              <div className="space-y-4">
                {contactEmails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block break-all rounded-xl border border-green-100 bg-green-50 p-4 text-sm font-medium text-green-800 transition hover:border-green-300 hover:bg-green-100"
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <Mail size={16} />
                      {t.emailSupport}
                    </div>

                    {email}
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-700">
                  💡 {t.tip}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {t.tipText}
                </p>
              </div>

            </div>
          </div>
        </div>

        <div className="mt-10">

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {t.myRequests}
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                {t.track}
              </p>
            </div>

            <button
              onClick={fetchRequests}
              disabled={loadingRequests}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 font-medium text-white transition hover:bg-green-800 disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={loadingRequests ? "animate-spin" : ""}
              />

              {loadingRequests ? t.loading : t.refresh}
            </button>
          </div>

          {loadingRequests && (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm">
              <p className="text-gray-600">
                {t.loadingRequests}
              </p>
            </div>
          )}

          {!loadingRequests && requestError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
              <p>{requestError}</p>

              <button
                onClick={fetchRequests}
                className="mt-3 font-semibold underline"
              >
                {t.tryAgain}
              </button>
            </div>
          )}

          {!loadingRequests &&
            !requestError &&
            requests.length === 0 && (
              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                <div className="mb-4 text-5xl">📩</div>

                <h3 className="text-lg font-semibold text-gray-800">
                  {t.noRequests}
                </h3>

                <p className="mt-2 text-gray-500">
                  {t.noRequestsText}
                </p>
              </div>
            )}

          {!loadingRequests &&
            !requestError &&
            requests.length > 0 && (
              <div className="space-y-5">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          {t.request} #{request.id}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {getCategoryLabel(request.category)}
                        </p>
                      </div>

                      <span
                        className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                          request.status
                        )}`}
                      >
                        {getStatusLabel(request.status)}
                      </span>
                    </div>

                    <div className="mt-5">
                      <p className="mb-2 text-sm font-semibold text-gray-700">
                        {t.yourMessage}
                      </p>

                      <div className="rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-600 whitespace-pre-wrap">
                        {request.description}
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-gray-500">
                          {t.submittedOn}
                        </p>

                        <p className="mt-1 text-sm font-medium text-gray-700">
                          {request.created_at
                            ? new Date(request.created_at).toLocaleString(dateLocale)
                            : t.na}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          {t.updatedOn}
                        </p>

                        <p className="mt-1 text-sm font-medium text-gray-700">
                          {request.updated_at
                            ? new Date(request.updated_at).toLocaleString(dateLocale)
                            : t.na}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t pt-4">
                      <p className="text-sm text-gray-600">
                        {getStatusMessage(request.status)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

        </div>

      </div>
    </div>
  );
}

export default HelpSupport;
