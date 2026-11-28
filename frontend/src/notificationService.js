
import { getToken } from "firebase/messaging";
import { getFirebaseMessaging, VAPID_KEY } from "./firebase";
import api from "./services/api";

const messages = {
  en: {
    login: "Farmer login required.",
    unsupported: "This browser does not support notifications.",
    permission: "Notification permission was not granted.",
    firebase: "Firebase messaging is not supported in this browser.",
    token: "Unable to generate notification token.",
    success: "Notifications enabled successfully!",
    error: "Unable to enable notifications. Please try again.",
  },
  hi: {
    login: "किसान का लॉगिन आवश्यक है।",
    unsupported: "यह ब्राउज़र नोटिफिकेशन का समर्थन नहीं करता है।",
    permission: "नोटिफिकेशन की अनुमति नहीं मिली।",
    firebase: "इस ब्राउज़र में Firebase मैसेजिंग उपलब्ध नहीं है।",
    token: "नोटिफिकेशन टोकन जनरेट नहीं हो सका।",
    success: "नोटिफिकेशन सफलतापूर्वक चालू हो गए हैं!",
    error: "नोटिफिकेशन चालू नहीं हो सके। कृपया फिर से कोशिश करें।",
  },
  kn: {
    login: "ರೈತರ ಲಾಗಿನ್ ಅಗತ್ಯವಿದೆ.",
    unsupported: "ಈ ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.",
    permission: "ಅಧಿಸೂಚನೆ ಅನುಮತಿ ನೀಡಲಾಗಿಲ್ಲ.",
    firebase: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ Firebase ಮೆಸೇಜಿಂಗ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.",
    token: "ಅಧಿಸೂಚನೆ ಟೋಕನ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    success: "ಅಧಿಸೂಚನೆಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ!",
    error: "ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  },
};

export const registerFarmerForNotifications = async () => {
  const language = localStorage.getItem("farmconnect-language") || "en";
  const ui = messages[language] || messages.en;

  try {
    const email = sessionStorage.getItem("userEmail");
    const role = sessionStorage.getItem("userRole");

    if (!email || role?.toLowerCase() !== "farmer") {
      return { success: false, message: ui.login };
    }

    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      !("serviceWorker" in navigator)
    ) {
      return { success: false, message: ui.unsupported };
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      return { success: false, message: ui.permission };
    }

    const messaging = await getFirebaseMessaging();

    if (!messaging) {
      return { success: false, message: ui.firebase };
    }

    const serviceWorkerRegistration =
      await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js"
      );

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration,
    });

    if (!token) {
      return { success: false, message: ui.token };
    }

    await api.post("/register-device-token", {
      email,
      role,
      token,
    });

    return { success: true, message: ui.success };
  } catch (error) {
    console.error("Notification registration error:", error);

    return { success: false, message: ui.error };
  }
};
