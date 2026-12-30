
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  LogOut,
  Search,
  Package,
  Sun,
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  CheckCircle,
  ArrowLeft,
  MapPin,
  CreditCard,
  MessageCircle,
  CircleHelp,
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import { translateText } from "../services/translationService";

function BuyerDashboard() {
  const navigate = useNavigate();
  const { language: appLanguage, setLanguage: setAppLanguage, t: uiT } =
    useLanguage();


const recognitionRef = useRef(null);
const voiceCommandHandledRef = useRef(false);
const processingRef = useRef(false);

// Separate protection for voice commands.
const voiceProcessingRef = useRef(false);
const voiceRequestIdRef = useRef(0);
const mountedRef = useRef(false);

  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");
  const [ordersCount, setOrdersCount] = useState(0);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState("");
  const [weatherDescription, setWeatherDescription] = useState("");

  const [nearbyCrops, setNearbyCrops] = useState([]);
  const [nearbyRadius, setNearbyRadius] = useState("25");
  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [nearbyError, setNearbyError] = useState("");
  const [nearbySearched, setNearbySearched] = useState(false);
  const [buyerLocation, setBuyerLocation] = useState(null);

  const [translatedCropNames, setTranslatedCropNames] = useState({});
const [translatedCropDescriptions, setTranslatedCropDescriptions] = useState({});

  const [listening, setListening] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [voiceMessage, setVoiceMessage] = useState("");

  const [processingOrder, setProcessingOrder] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState("1");
  const [checkoutError, setCheckoutError] = useState("");
  const [lastOrder, setLastOrder] = useState(null);

  const [address, setAddress] = useState({
    full_name: sessionStorage.getItem("userName") || "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    instructions: "",
  });

  const buyerName = sessionStorage.getItem("userName") || "Buyer";

  const getBuyerEmail = () => {
    const email = sessionStorage.getItem("userEmail");
    return email && email !== "null" && email !== "undefined"
      ? email.trim().toLowerCase()
      : "";
  };

  const languageCodes = {
    en: "en-IN",
    hi: "hi-IN",
    kn: "kn-IN",
  };

  const language = languageCodes[appLanguage] || "en-IN";

  // Dashboard and checkout translations.
  const translations = {
    en: {
      listening: "Listening...",
      help: 'Try: "Help", "Show available crops", "Find tomatoes", "Buy 5 kg tomatoes", "Show my orders", or "Check weather".',
      assistant: "Assistant",
      recognized: "Recognized",
      chooseLanguage: "Choose your language",
      speakCommand: "Speak Command",
      voiceAssistant: "Buyer Voice Assistant",
      voiceDescription: "Talk in English, Hindi, or Kannada.",
      helpSupport: "Help & Support",
      welcomeBack: "Welcome Back",
      myOrders: "My Orders",
      profile: "Profile",
      logout: "Logout",
      directFarmMarket: "DIRECT FARM MARKET",
      buyFreshCrops: "Buy Fresh Crops Directly From Farmers",
      discoverCrops: "Discover fresh agricultural products, connect directly with farmers and place your order easily.",
      availableProducts: "Available Products",
      freshCrops: "Fresh Crops",
      trackPurchases: "Track your purchases",
      weather: "Weather",
      currentWeather: "Current weather",
      humidity: "Humidity",
      wind: "Wind",
      supportRequests: "My Support Requests",
      supportDescription: "Track your submitted requests and check their latest status.",
      viewRequests: "View My Requests",
      nearbyTitle: "Find Nearby Crops",
      nearbyDescription: "Discover available crops near your current location.",
      searchRadius: "Search radius",
      within: "Within",
      findingCrops: "Finding Crops...",
      useLocation: "Use My Location",
      yourLocation: "Your location",
      locationUnsupported: "Location is not supported by this browser.",
      locationDenied: "Location permission was denied. Allow location access in your browser settings.",
      locationUnavailable: "Your location could not be determined. Please try again.",
      locationTimeout: "Location request timed out. Please try again.",
      locationFailed: "Unable to access your location.",
      nearbyFailed: "Unable to find nearby crops. Please try again.",
      noNearbyCrops: "No crops with saved locations were found within",
      tryLargerRadius: "Try a larger radius or check whether farmers have saved their crop locations.",
      nearbyCrops: "Nearby crops",
      farmer: "Farmer",
      localFarmer: "Local Farmer",
      away: "away",
      available: "Available",
      buyDirectly: "Buy Directly",
      products: "products",
      searchCrops: "Search crops...",
      noCrops: "No crops found",
      tryAnotherCrop: "Try searching for another crop.",
      showAllCrops: "Show all crops",
      fresh: "Fresh",
      copyright: "Connecting farmers and buyers directly.",
      backMarketplace: "Back to marketplace",
      selectQuantity: "Select quantity",
      deliveryAddress: "Delivery address",
      reviewPayment: "Review & payment",
      selectQuantityTitle: "Select quantity",
      selectQuantityDescription: "Choose how many kilograms you want to purchase.",
      quantityKg: "Quantity in kilograms *",
      estimatedTotal: "Estimated total",
      continueAddress: "Continue to Delivery Address",
      enterAddress: "Enter delivery address",
      addressDescription: "Provide the address where the farmer should deliver your order.",
      fullName: "Full name *",
      enterFullName: "Enter full name",
      phone: "Phone number *",
      enterPhone: "Enter phone number",
      house: "House / Flat number *",
      housePlaceholder: "House or flat number",
      street: "Street / Area *",
      streetPlaceholder: "Street or area",
      city: "City *",
      state: "State *",
      pincode: "PIN code *",
      pincodePlaceholder: "6-digit PIN code",
      instructions: "Delivery instructions (optional)",
      instructionsPlaceholder: "Landmark or instructions for delivery",
      back: "Back",
      reviewOrder: "Review Order",
      reviewTitle: "Review order and total",
      reviewDescription: "Verify your order, delivery address and payment method before placing it.",
      orderSummary: "Order summary",
      crop: "Crop",
      quantity: "Quantity",
      pricePerKg: "Price per Kg",
      total: "Total",
      editAddress: "Edit address",
      paymentMethod: "Payment method",
      cod: "Cash on Delivery (COD)",
      paymentPending: "Payment status: Pending. Pay when your order is delivered.",
      placingOrder: "Placing Order...",
      placeOrder: "Place Order",
      orderSuccessTitle: "Order placed successfully!",
      orderSuccessDescription: "Your order has been saved. You can track its progress in My Orders.",
      orderId: "Order ID",
      payment: "Payment",
      paymentStatus: "Payment status",
      pending: "Pending",
      deliveryAddressLabel: "Delivery address",
      continueShopping: "Continue Shopping",
      trackOrder: "Track Order",
      secureCheckout: "Secure checkout for",
      orderPlaced: "Your order has been placed successfully.",
      orderFailed: "I could not place your order. Please check your internet connection and available stock.",
      stockChanged: "The available stock has changed. Please check the updated stock.",
      unavailable: "This product is no longer available.",
      loginAgain: "Please log in again before placing an order.",
      invalidQuantity: "Please provide a valid quantity in kilograms.",
      invalidPrice: "The product price is invalid. Please contact the farmer.",
      stockError: "The available stock could not be verified.",
      onlyAvailable: "Only",
      kgAvailable: "kilograms are currently available.",
      enterNameError: "Please enter your full name.",
      enterPhoneError: "Please enter your phone number.",
      enterHouseError: "Please enter your house or flat number.",
      enterStreetError: "Please enter your street or area.",
      enterCityError: "Please enter your city.",
      enterStateError: "Please enter your state.",
      enterPincodeError: "Please enter your PIN code.",
      invalidPhone: "Please enter a valid phone number.",
      invalidPincode: "Please enter a valid 6-digit PIN code.",
      deliveryInstructions: "Delivery instructions",
      searching: "Searching for",
      showCrops: "Showing all available crops.",
      noCrop: "I could not find that product. Please try another crop name.",
      notUnderstood: "Sorry, I did not understand. Please try again or say Help.",
      noSpeech: "I could not recognize your speech. Please try again.",
      micDenied: "Please allow microphone access in your browser settings.",
      voiceUnavailable: "Voice recognition is not supported in this browser. Please use Google Chrome.",
      openingOrders: "Opening your orders.",
      openingWeather: "Opening weather information.",
      openingProfile: "Opening your profile.",
      dashboard: "You are on the buyer dashboard.",
      weatherFailed: "Unable to load weather.",
      weatherLocation: "Allow location access to see your local weather.",
      humidityLabel: "Humidity",
      windLabel: "Wind",
    },
    hi: {
      listening: "सुन रही हूँ...",
      help: 'कहें: "मदद", "सभी फसलें दिखाओ", "टमाटर खोजो", "5 किलो टमाटर खरीदो", "मेरे ऑर्डर दिखाओ" या "मौसम बताओ"।',
      assistant: "सहायक",
      recognized: "पहचाना गया",
      chooseLanguage: "अपनी भाषा चुनें",
      speakCommand: "बोलकर बताएं",
      voiceAssistant: "खरीदार वॉइस असिस्टेंट",
      voiceDescription: "अंग्रेज़ी, हिंदी या कन्नड़ में बात करें।",
      helpSupport: "सहायता और समर्थन",
      welcomeBack: "वापसी पर स्वागत है",
      myOrders: "मेरे ऑर्डर",
      profile: "प्रोफ़ाइल",
      logout: "लॉग आउट",
      directFarmMarket: "सीधा किसान बाज़ार",
      buyFreshCrops: "किसानों से सीधे ताज़ी फसलें खरीदें",
      discoverCrops: "ताज़े कृषि उत्पाद खोजें, किसानों से सीधे जुड़ें और आसानी से ऑर्डर करें।",
      availableProducts: "उपलब्ध उत्पाद",
      freshCrops: "ताज़ी फसलें",
      trackPurchases: "अपनी खरीदारी ट्रैक करें",
      weather: "मौसम",
      currentWeather: "वर्तमान मौसम",
      humidity: "नमी",
      wind: "हवा",
      supportRequests: "मेरे सहायता अनुरोध",
      supportDescription: "अपने अनुरोधों और उनकी नवीनतम स्थिति को देखें।",
      viewRequests: "मेरे अनुरोध देखें",
      nearbyTitle: "आस-पास की फसलें खोजें",
      nearbyDescription: "अपने वर्तमान स्थान के पास उपलब्ध फसलें खोजें।",
      searchRadius: "खोज की दूरी",
      within: "के भीतर",
      findingCrops: "फसलें खोजी जा रही हैं...",
      useLocation: "मेरा स्थान उपयोग करें",
      yourLocation: "आपका स्थान",
      locationUnsupported: "यह ब्राउज़र स्थान सुविधा का समर्थन नहीं करता।",
      locationDenied: "स्थान की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग्स में स्थान की अनुमति दें।",
      locationUnavailable: "आपका स्थान नहीं मिल पाया। कृपया फिर से कोशिश करें।",
      locationTimeout: "स्थान अनुरोध का समय समाप्त हो गया। कृपया फिर से कोशिश करें।",
      locationFailed: "आपका स्थान प्राप्त नहीं हो सका।",
      nearbyFailed: "आस-पास की फसलें नहीं मिल सकीं। कृपया फिर से कोशिश करें।",
      noNearbyCrops: "इस दूरी के भीतर सहेजे गए स्थान वाली कोई फसल नहीं मिली:",
      tryLargerRadius: "अधिक दूरी चुनें या जाँचें कि किसानों ने अपने फसल स्थान सहेजे हैं या नहीं।",
      nearbyCrops: "आस-पास की फसलें",
      farmer: "किसान",
      localFarmer: "स्थानीय किसान",
      away: "दूर",
      available: "उपलब्ध",
      buyDirectly: "सीधे खरीदें",
      products: "उत्पाद",
      searchCrops: "फसलें खोजें...",
      noCrops: "कोई फसल नहीं मिली",
      tryAnotherCrop: "किसी दूसरी फसल का नाम खोजें।",
      showAllCrops: "सभी फसलें दिखाएं",
      fresh: "ताज़ा",
      copyright: "किसानों और खरीदारों को सीधे जोड़ना।",
      backMarketplace: "बाज़ार पर वापस जाएं",
      selectQuantity: "मात्रा चुनें",
      deliveryAddress: "डिलीवरी का पता",
      reviewPayment: "ऑर्डर और भुगतान की समीक्षा",
      selectQuantityTitle: "मात्रा चुनें",
      selectQuantityDescription: "चुनें कि आप कितने किलोग्राम खरीदना चाहते हैं।",
      quantityKg: "किलोग्राम में मात्रा *",
      estimatedTotal: "अनुमानित कुल कीमत",
      continueAddress: "डिलीवरी पते पर आगे बढ़ें",
      enterAddress: "डिलीवरी का पता दर्ज करें",
      addressDescription: "वह पता दें जहां किसान आपका ऑर्डर पहुंचाएगा।",
      fullName: "पूरा नाम *",
      enterFullName: "पूरा नाम दर्ज करें",
      phone: "फ़ोन नंबर *",
      enterPhone: "फ़ोन नंबर दर्ज करें",
      house: "मकान / फ्लैट नंबर *",
      housePlaceholder: "मकान या फ्लैट नंबर",
      street: "सड़क / क्षेत्र *",
      streetPlaceholder: "सड़क या क्षेत्र",
      city: "शहर *",
      state: "राज्य *",
      pincode: "पिन कोड *",
      pincodePlaceholder: "6 अंकों का पिन कोड",
      instructions: "डिलीवरी निर्देश (वैकल्पिक)",
      instructionsPlaceholder: "पहचान का स्थान या डिलीवरी निर्देश",
      back: "वापस",
      reviewOrder: "ऑर्डर की समीक्षा करें",
      reviewTitle: "ऑर्डर और कुल कीमत की समीक्षा",
      reviewDescription: "ऑर्डर देने से पहले ऑर्डर, पता और भुगतान विधि जाँचें।",
      orderSummary: "ऑर्डर का विवरण",
      crop: "फसल",
      quantity: "मात्रा",
      pricePerKg: "प्रति किलो कीमत",
      total: "कुल",
      editAddress: "पता बदलें",
      paymentMethod: "भुगतान का तरीका",
      cod: "डिलीवरी पर नकद भुगतान (COD)",
      paymentPending: "भुगतान स्थिति: लंबित। ऑर्डर मिलने पर भुगतान करें।",
      placingOrder: "ऑर्डर दिया जा रहा है...",
      placeOrder: "ऑर्डर दें",
      orderSuccessTitle: "ऑर्डर सफलतापूर्वक दे दिया गया!",
      orderSuccessDescription: "आपका ऑर्डर सहेज लिया गया है। आप इसे मेरे ऑर्डर में ट्रैक कर सकते हैं।",
      orderId: "ऑर्डर आईडी",
      payment: "भुगतान",
      paymentStatus: "भुगतान स्थिति",
      pending: "लंबित",
      deliveryAddressLabel: "डिलीवरी का पता",
      continueShopping: "खरीदारी जारी रखें",
      trackOrder: "ऑर्डर ट्रैक करें",
      secureCheckout: "सुरक्षित चेकआउट",
      orderPlaced: "आपका ऑर्डर सफलतापूर्वक दे दिया गया है।",
      orderFailed: "ऑर्डर नहीं हो पाया। कृपया इंटरनेट और उपलब्ध स्टॉक जाँचें।",
      stockChanged: "उपलब्ध स्टॉक बदल गया है। कृपया नया स्टॉक देखें।",
      unavailable: "यह उत्पाद अब उपलब्ध नहीं है।",
      loginAgain: "ऑर्डर देने से पहले कृपया दोबारा लॉगिन करें।",
      invalidQuantity: "कृपया किलोग्राम में सही मात्रा बताएं।",
      invalidPrice: "उत्पाद की कीमत सही नहीं है। किसान से संपर्क करें।",
      stockError: "उपलब्ध स्टॉक की पुष्टि नहीं हो पाई।",
      onlyAvailable: "केवल",
      kgAvailable: "किलोग्राम अभी उपलब्ध हैं।",
      enterNameError: "कृपया अपना पूरा नाम दर्ज करें।",
      enterPhoneError: "कृपया अपना फ़ोन नंबर दर्ज करें।",
      enterHouseError: "कृपया मकान या फ्लैट नंबर दर्ज करें।",
      enterStreetError: "कृपया सड़क या क्षेत्र दर्ज करें।",
      enterCityError: "कृपया अपना शहर दर्ज करें।",
      enterStateError: "कृपया अपना राज्य दर्ज करें।",
      enterPincodeError: "कृपया अपना पिन कोड दर्ज करें।",
      invalidPhone: "कृपया सही फ़ोन नंबर दर्ज करें।",
      invalidPincode: "कृपया 6 अंकों का सही पिन कोड दर्ज करें।",
      deliveryInstructions: "डिलीवरी निर्देश",
      searching: "खोज रही हूँ",
      showCrops: "सभी उपलब्ध फसलें दिखा रही हूँ।",
      noCrop: "यह उत्पाद नहीं मिला। कृपया दूसरी फसल का नाम बोलें।",
      notUnderstood: "माफ़ कीजिए, मैं समझ नहीं पाई। कृपया फिर से बोलें या मदद कहें।",
      noSpeech: "मैं आपकी आवाज़ पहचान नहीं पाई। कृपया फिर से कोशिश करें।",
      micDenied: "कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें।",
      voiceUnavailable: "इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। कृपया Google Chrome का उपयोग करें।",
      openingOrders: "आपके ऑर्डर खोल रही हूँ।",
      openingWeather: "मौसम की जानकारी खोल रही हूँ।",
      openingProfile: "आपकी प्रोफ़ाइल खोल रही हूँ।",
      dashboard: "आप खरीदार डैशबोर्ड पर हैं।",
      weatherFailed: "मौसम की जानकारी लोड नहीं हो सकी।",
      weatherLocation: "स्थानीय मौसम देखने के लिए स्थान की अनुमति दें।",
      humidityLabel: "नमी",
      windLabel: "हवा",
    },
    kn: {
      listening: "ಕೇಳುತ್ತಿದ್ದೇನೆ...",
      help: 'ಹೀಗೆ ಹೇಳಿ: "ಸಹಾಯ", "ಎಲ್ಲಾ ಬೆಳೆಗಳನ್ನು ತೋರಿಸು", "ಟೊಮೇಟೊ ಹುಡುಕು", "5 ಕೆಜಿ ಟೊಮೇಟೊ ಖರೀದಿಸು", "ನನ್ನ ಆರ್ಡರ್ ತೋರಿಸು" ಅಥವಾ "ಹವಾಮಾನ ಪರಿಶೀಲಿಸು".',
      assistant: "ಸಹಾಯಕ",
      recognized: "ಗುರುತಿಸಲಾಗಿದೆ",
      chooseLanguage: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      speakCommand: "ಮಾತನಾಡಿ",
      voiceAssistant: "ಖರೀದಿದಾರರ ಧ್ವನಿ ಸಹಾಯಕ",
      voiceDescription: "ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ.",
      helpSupport: "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",
      welcomeBack: "ಮತ್ತೆ ಸ್ವಾಗತ",
      myOrders: "ನನ್ನ ಆರ್ಡರ್‌ಗಳು",
      profile: "ಪ್ರೊಫೈಲ್",
      logout: "ಲಾಗ್ ಔಟ್",
      directFarmMarket: "ನೇರ ರೈತ ಮಾರುಕಟ್ಟೆ",
      buyFreshCrops: "ರೈತರಿಂದ ನೇರವಾಗಿ ತಾಜಾ ಬೆಳೆಗಳನ್ನು ಖರೀದಿಸಿ",
      discoverCrops: "ತಾಜಾ ಕೃಷಿ ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ, ರೈತರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಸುಲಭವಾಗಿ ಆರ್ಡರ್ ಮಾಡಿ.",
      availableProducts: "ಲಭ್ಯವಿರುವ ಉತ್ಪನ್ನಗಳು",
      freshCrops: "ತಾಜಾ ಬೆಳೆಗಳು",
      trackPurchases: "ನಿಮ್ಮ ಖರೀದಿಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
      weather: "ಹವಾಮಾನ",
      currentWeather: "ಪ್ರಸ್ತುತ ಹವಾಮಾನ",
      humidity: "ತೇವಾಂಶ",
      wind: "ಗಾಳಿ",
      supportRequests: "ನನ್ನ ಸಹಾಯ ವಿನಂತಿಗಳು",
      supportDescription: "ನೀವು ಸಲ್ಲಿಸಿದ ವಿನಂತಿಗಳು ಮತ್ತು ಅವುಗಳ ಇತ್ತೀಚಿನ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      viewRequests: "ನನ್ನ ವಿನಂತಿಗಳನ್ನು ನೋಡಿ",
      nearbyTitle: "ಹತ್ತಿರದ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ",
      nearbyDescription: "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳದ ಹತ್ತಿರ ಲಭ್ಯವಿರುವ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ.",
      searchRadius: "ಹುಡುಕಾಟದ ವ್ಯಾಪ್ತಿ",
      within: "ಒಳಗೆ",
      findingCrops: "ಬೆಳೆಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
      useLocation: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
      yourLocation: "ನಿಮ್ಮ ಸ್ಥಳ",
      locationUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ.",
      locationDenied: "ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ.",
      locationUnavailable: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಕಂಡುಹಿಡಿಯಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      locationTimeout: "ಸ್ಥಳ ವಿನಂತಿಯ ಸಮಯ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      locationFailed: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
      nearbyFailed: "ಹತ್ತಿರದ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      noNearbyCrops: "ಈ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಸ್ಥಳವನ್ನು ಉಳಿಸಿರುವ ಬೆಳೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ:",
      tryLargerRadius: "ಹೆಚ್ಚಿನ ವ್ಯಾಪ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ರೈತರು ತಮ್ಮ ಬೆಳೆಗಳ ಸ್ಥಳವನ್ನು ಉಳಿಸಿದ್ದಾರೆಯೇ ಪರಿಶೀಲಿಸಿ.",
      nearbyCrops: "ಹತ್ತಿರದ ಬೆಳೆಗಳು",
      farmer: "ರೈತ",
      localFarmer: "ಸ್ಥಳೀಯ ರೈತ",
      away: "ದೂರ",
      available: "ಲಭ್ಯವಿದೆ",
      buyDirectly: "ನೇರವಾಗಿ ಖರೀದಿಸಿ",
      products: "ಉತ್ಪನ್ನಗಳು",
      searchCrops: "ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ...",
      noCrops: "ಯಾವುದೇ ಬೆಳೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
      tryAnotherCrop: "ಬೇರೆ ಬೆಳೆಯ ಹೆಸರನ್ನು ಹುಡುಕಿ.",
      showAllCrops: "ಎಲ್ಲಾ ಬೆಳೆಗಳನ್ನು ತೋರಿಸು",
      fresh: "ತಾಜಾ",
      copyright: "ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುವುದು.",
      backMarketplace: "ಮಾರುಕಟ್ಟೆಗೆ ಹಿಂತಿರುಗಿ",
      selectQuantity: "ಪ್ರಮಾಣ ಆಯ್ಕೆಮಾಡಿ",
      deliveryAddress: "ವಿತರಣಾ ವಿಳಾಸ",
      reviewPayment: "ಆರ್ಡರ್ ಮತ್ತು ಪಾವತಿ ಪರಿಶೀಲನೆ",
      selectQuantityTitle: "ಪ್ರಮಾಣ ಆಯ್ಕೆಮಾಡಿ",
      selectQuantityDescription: "ನೀವು ಎಷ್ಟು ಕಿಲೋಗ್ರಾಂ ಖರೀದಿಸಲು ಬಯಸುತ್ತೀರಿ ಎಂದು ಆಯ್ಕೆಮಾಡಿ.",
      quantityKg: "ಕಿಲೋಗ್ರಾಂಗಳಲ್ಲಿ ಪ್ರಮಾಣ *",
      estimatedTotal: "ಅಂದಾಜು ಒಟ್ಟು ಮೊತ್ತ",
      continueAddress: "ವಿತರಣಾ ವಿಳಾಸಕ್ಕೆ ಮುಂದುವರಿಯಿರಿ",
      enterAddress: "ವಿತರಣಾ ವಿಳಾಸ ನಮೂದಿಸಿ",
      addressDescription: "ರೈತರು ನಿಮ್ಮ ಆರ್ಡರ್ ತಲುಪಿಸಬೇಕಾದ ವಿಳಾಸವನ್ನು ನೀಡಿ.",
      fullName: "ಪೂರ್ಣ ಹೆಸರು *",
      enterFullName: "ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      phone: "ಫೋನ್ ಸಂಖ್ಯೆ *",
      enterPhone: "ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      house: "ಮನೆ / ಫ್ಲಾಟ್ ಸಂಖ್ಯೆ *",
      housePlaceholder: "ಮನೆ ಅಥವಾ ಫ್ಲಾಟ್ ಸಂಖ್ಯೆ",
      street: "ರಸ್ತೆ / ಪ್ರದೇಶ *",
      streetPlaceholder: "ರಸ್ತೆ ಅಥವಾ ಪ್ರದೇಶ",
      city: "ನಗರ *",
      state: "ರಾಜ್ಯ *",
      pincode: "ಪಿನ್ ಕೋಡ್ *",
      pincodePlaceholder: "6 ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್",
      instructions: "ವಿತರಣಾ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)",
      instructionsPlaceholder: "ಗುರುತಿನ ಸ್ಥಳ ಅಥವಾ ವಿತರಣಾ ಸೂಚನೆಗಳು",
      back: "ಹಿಂದಕ್ಕೆ",
      reviewOrder: "ಆರ್ಡರ್ ಪರಿಶೀಲಿಸಿ",
      reviewTitle: "ಆರ್ಡರ್ ಮತ್ತು ಒಟ್ಟು ಮೊತ್ತ ಪರಿಶೀಲಿಸಿ",
      reviewDescription: "ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ಆರ್ಡರ್, ವಿಳಾಸ ಮತ್ತು ಪಾವತಿ ವಿಧಾನ ಪರಿಶೀಲಿಸಿ.",
      orderSummary: "ಆರ್ಡರ್ ವಿವರಗಳು",
      crop: "ಬೆಳೆ",
      quantity: "ಪ್ರಮಾಣ",
      pricePerKg: "ಪ್ರತಿ ಕೆಜಿಗೆ ಬೆಲೆ",
      total: "ಒಟ್ಟು",
      editAddress: "ವಿಳಾಸ ಸಂಪಾದಿಸಿ",
      paymentMethod: "ಪಾವತಿ ವಿಧಾನ",
      cod: "ವಿತರಣೆಯ ಸಮಯದಲ್ಲಿ ನಗದು (COD)",
      paymentPending: "ಪಾವತಿ ಸ್ಥಿತಿ: ಬಾಕಿ ಇದೆ. ಆರ್ಡರ್ ತಲುಪಿದಾಗ ಪಾವತಿಸಿ.",
      placingOrder: "ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      placeOrder: "ಆರ್ಡರ್ ಮಾಡಿ",
      orderSuccessTitle: "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ!",
      orderSuccessDescription: "ನಿಮ್ಮ ಆರ್ಡರ್ ಉಳಿಸಲಾಗಿದೆ. ನನ್ನ ಆರ್ಡರ್‌ಗಳಲ್ಲಿ ಅದರ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.",
      orderId: "ಆರ್ಡರ್ ಐಡಿ",
      payment: "ಪಾವತಿ",
      paymentStatus: "ಪಾವತಿ ಸ್ಥಿತಿ",
      pending: "ಬಾಕಿ ಇದೆ",
      deliveryAddressLabel: "ವಿತರಣಾ ವಿಳಾಸ",
      continueShopping: "ಖರೀದಿ ಮುಂದುವರಿಸಿ",
      trackOrder: "ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
      secureCheckout: "ಸುರಕ್ಷಿತ ಚೆಕ್‌ಔಟ್",
      orderPlaced: "ನಿಮ್ಮ ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ.",
      orderFailed: "ಆರ್ಡರ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಲಭ್ಯವಿರುವ ಸ್ಟಾಕ್ ಪರಿಶೀಲಿಸಿ.",
      stockChanged: "ಲಭ್ಯವಿರುವ ಸ್ಟಾಕ್ ಬದಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಹೊಸ ಸ್ಟಾಕ್ ಪರಿಶೀಲಿಸಿ.",
      unavailable: "ಈ ಉತ್ಪನ್ನ ಈಗ ಲಭ್ಯವಿಲ್ಲ.",
      loginAgain: "ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
      invalidQuantity: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಕಿಲೋಗ್ರಾಂ ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ.",
      invalidPrice: "ಉತ್ಪನ್ನದ ಬೆಲೆ ಸರಿಯಾಗಿಲ್ಲ. ರೈತರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      stockError: "ಲಭ್ಯವಿರುವ ಸ್ಟಾಕ್ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
      onlyAvailable: "ಕೇವಲ",
      kgAvailable: "ಕಿಲೋಗ್ರಾಂ ಮಾತ್ರ ಈಗ ಲಭ್ಯವಿದೆ.",
      enterNameError: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
      enterPhoneError: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      enterHouseError: "ದಯವಿಟ್ಟು ಮನೆ ಅಥವಾ ಫ್ಲಾಟ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      enterStreetError: "ದಯವಿಟ್ಟು ರಸ್ತೆ ಅಥವಾ ಪ್ರದೇಶವನ್ನು ನಮೂದಿಸಿ.",
      enterCityError: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ನಗರವನ್ನು ನಮೂದಿಸಿ.",
      enterStateError: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಾಜ್ಯವನ್ನು ನಮೂದಿಸಿ.",
      enterPincodeError: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪಿನ್ ಕೋಡ್ ನಮೂದಿಸಿ.",
      invalidPhone: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      invalidPincode: "ದಯವಿಟ್ಟು ಸರಿಯಾದ 6 ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್ ನಮೂದಿಸಿ.",
      deliveryInstructions: "ವಿತರಣಾ ಸೂಚನೆಗಳು",
      searching: "ಹುಡುಕುತ್ತಿದ್ದೇನೆ",
      showCrops: "ಲಭ್ಯವಿರುವ ಎಲ್ಲಾ ಬೆಳೆಗಳನ್ನು ತೋರಿಸುತ್ತಿದ್ದೇನೆ.",
      noCrop: "ಆ ಉತ್ಪನ್ನ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಬೆಳೆಯ ಹೆಸರನ್ನು ಹೇಳಿ.",
      notUnderstood: "ಕ್ಷಮಿಸಿ, ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಸಹಾಯ ಎಂದು ಹೇಳಿ.",
      noSpeech: "ನಿಮ್ಮ ಮಾತುಗಳನ್ನು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      micDenied: "ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನೀಡಿ.",
      voiceUnavailable: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. Google Chrome ಬಳಸಿ.",
      openingOrders: "ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳನ್ನು ತೆರೆಯುತ್ತಿದ್ದೇನೆ.",
      openingWeather: "ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ತೆರೆಯುತ್ತಿದ್ದೇನೆ.",
      openingProfile: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ತೆರೆಯುತ್ತಿದ್ದೇನೆ.",
      dashboard: "ನೀವು ಖರೀದಿದಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿದ್ದೀರಿ.",
      weatherFailed: "ಹವಾಮಾನವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
      weatherLocation: "ಸ್ಥಳೀಯ ಹವಾಮಾನ ನೋಡಲು ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ.",
      humidityLabel: "ತೇವಾಂಶ",
      windLabel: "ಗಾಳಿ",
    },
  };

  const T = (key) =>
    translations[appLanguage]?.[key] ||
    translations.en[key] ||
    key;

  const voiceMessages = {
    en: {
      listening: "Listening. Please speak now.",
      help: translations.en.help,
      notUnderstood: translations.en.notUnderstood,
      noSpeech: translations.en.noSpeech,
      micDenied: translations.en.micDenied,
      voiceUnavailable: translations.en.voiceUnavailable,
      searching: "Searching for",
      showCrops: translations.en.showCrops,
      noCrop: translations.en.noCrop,
      orderSuccess: translations.en.orderPlaced,
      orderFailed: translations.en.orderFailed,
      stockChanged: translations.en.stockChanged,
      unavailable: translations.en.unavailable,
      loginAgain: translations.en.loginAgain,
      openingOrders: "Opening your orders.",
      openingWeather: "Opening weather information.",
      openingProfile: "Opening your profile.",
      dashboard: "You are on the buyer dashboard.",
      onlyAvailable: "Only",
      kgAvailable: "kilograms are currently available.",
      invalidQuantity: translations.en.invalidQuantity,
      invalidPrice: translations.en.invalidPrice,
      stockError: translations.en.stockError,
    },
    hi: {
      listening: "मैं सुन रही हूँ। कृपया अब बोलिए।",
      help: translations.hi.help,
      notUnderstood: translations.hi.notUnderstood,
      noSpeech: translations.hi.noSpeech,
      micDenied: translations.hi.micDenied,
      voiceUnavailable: translations.hi.voiceUnavailable,
      searching: "खोज रही हूँ",
      showCrops: translations.hi.showCrops,
      noCrop: translations.hi.noCrop,
      orderSuccess: "आपका ऑर्डर सफलतापूर्वक दे दिया गया है।",
      orderFailed: translations.hi.orderFailed,
      stockChanged: translations.hi.stockChanged,
      unavailable: translations.hi.unavailable,
      loginAgain: translations.hi.loginAgain,
      openingOrders: "आपके ऑर्डर खोल रही हूँ।",
      openingWeather: "मौसम की जानकारी खोल रही हूँ।",
      openingProfile: "आपकी प्रोफ़ाइल खोल रही हूँ।",
      dashboard: "आप खरीदार डैशबोर्ड पर हैं।",
      onlyAvailable: "केवल",
      kgAvailable: "किलोग्राम अभी उपलब्ध हैं।",
      invalidQuantity: translations.hi.invalidQuantity,
      invalidPrice: translations.hi.invalidPrice,
      stockError: translations.hi.stockError,
    },
    kn: {
      listening: "ನಾನು ಕೇಳುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಈಗ ಮಾತನಾಡಿ.",
      help: translations.kn.help,
      notUnderstood: translations.kn.notUnderstood,
      noSpeech: translations.kn.noSpeech,
      micDenied: translations.kn.micDenied,
      voiceUnavailable: translations.kn.voiceUnavailable,
      searching: "ಹುಡುಕುತ್ತಿದ್ದೇನೆ",
      showCrops: translations.kn.showCrops,
      noCrop: translations.kn.noCrop,
      orderSuccess: "ನಿಮ್ಮ ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ.",
      orderFailed: translations.kn.orderFailed,
      stockChanged: translations.kn.stockChanged,
      unavailable: translations.kn.unavailable,
      loginAgain: translations.kn.loginAgain,
      openingOrders: "ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳನ್ನು ತೆರೆಯುತ್ತಿದ್ದೇನೆ.",
      openingWeather: "ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ತೆರೆಯುತ್ತಿದ್ದೇನೆ.",
      openingProfile: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ತೆರೆಯುತ್ತಿದ್ದೇನೆ.",
      dashboard: "ನೀವು ಖರೀದಿದಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿದ್ದೀರಿ.",
      onlyAvailable: "ಕೇವಲ",
      kgAvailable: "ಕಿಲೋಗ್ರಾಂ ಮಾತ್ರ ಈಗ ಲಭ್ಯವಿದೆ.",
      invalidQuantity: translations.kn.invalidQuantity,
      invalidPrice: translations.kn.invalidPrice,
      stockError: translations.kn.stockError,
    },
  };

  const voiceT = (key) =>
    voiceMessages[appLanguage]?.[key] ||
    voiceMessages.en[key] ||
    "";

  const normalizeText = (value) =>
    String(value || "")
      .toLowerCase()
      .normalize("NFC")
      .replace(/[०-९]/g, (digit) =>
        String("०१२३४५६७८९".indexOf(digit))
      )
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/[.,!?।]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const speak = (message, onFinished) => {
  setVoiceMessage(message);

  if (!("speechSynthesis" in window)) {
    onFinished?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(message);

  utterance.lang = language || "en-IN";
  utterance.rate = 0.95;
  utterance.pitch = 1;

  const prefix = utterance.lang.split("-")[0].toLowerCase();
  const voices = window.speechSynthesis.getVoices();

  const selectedVoice =
    voices.find(
      (voice) =>
        voice.lang.toLowerCase() === utterance.lang.toLowerCase()
    ) ||
    voices.find(
      (voice) =>
        voice.lang.toLowerCase().startsWith(prefix)
    );

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  if (onFinished) {
    utterance.onend = onFinished;
  }

  utterance.onerror = (event) => {
    console.error("Speech synthesis error:", event.error);
    onFinished?.();
  };

  window.speechSynthesis.speak(utterance);
};
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return "";
    if (imageUrl.startsWith("http")) return imageUrl;

    const baseURL =
      import.meta.env.VITE_API_URL ||
      "https://farmconnect-ai-gkhb.onrender.com";

    const cleanPath = imageUrl.replace(/\\/g, "/");
    return `${baseURL}/${cleanPath.replace(/^\/+/, "")}`;
  };

  const getCropVoiceNames = async (crop) => {
  const names = [
    crop.crop_name,
    crop.crop_name_en,
    crop.crop_name_hi,
    crop.crop_name_kn,
    crop.name,
    ...(Array.isArray(crop.aliases) ? crop.aliases : []),
    ...(Array.isArray(crop.aliases_hi) ? crop.aliases_hi : []),
    ...(Array.isArray(crop.aliases_kn) ? crop.aliases_kn : []),
  ]
    .map((name) => normalizeText(name))
    .filter(Boolean);

  const uniqueNames = [...new Set(names)];

  const translations = await Promise.all(
    uniqueNames.map(async (name) => {
      const results = await Promise.all(
        ["hi", "kn"].map(async (target) => {
          try {
            const translated = await translateText(name, "en", target);
            return normalizeText(translated);
          } catch {
            return "";
          }
        })
      );

      return results.filter(Boolean);
    })
  );

  return [
    ...new Set([
      ...uniqueNames,
      ...translations.flat(),
    ]),
  ];
};

  const findCropByVoice = async (name) => {
  const wanted = normalizeText(name);
  if (!wanted) return null;

  const cropNames = await Promise.all(
    crops.map(async (crop) => ({
      crop,
      names: await getCropVoiceNames(crop),
    }))
  );

  const exactMatch = cropNames.find(({ names }) =>
    names.includes(wanted)
  );

  if (exactMatch) return exactMatch.crop;

  const matches = cropNames
    .filter(({ names }) =>
      names.some(
        (cropName) =>
          cropName.includes(wanted) || wanted.includes(cropName)
      )
    )
    .sort((a, b) => {
      const aLength = Math.min(
        ...a.names.map((name) => Math.abs(name.length - wanted.length))
      );

      const bLength = Math.min(
        ...b.names.map((name) => Math.abs(name.length - wanted.length))
      );

      return aLength - bLength;
    });

  return matches[0]?.crop || null;
};

const cropDisplayName = (crop) =>
  translatedCropNames[String(crop?.id)] || crop?.crop_name || "";

const cropDisplayDescription = (crop) =>
  translatedCropDescriptions[String(crop?.id)] ||
  crop?.description ||
  "";

const translateCropNames = async (cropList) => {
  if (!Array.isArray(cropList)) return;

  if (appLanguage === "en") {
    setTranslatedCropNames({});
    setTranslatedCropDescriptions({});
    return;
  }

  const uniqueCrops = [
    ...new Map(
      cropList
        .filter((crop) => crop?.id)
        .map((crop) => [String(crop.id), crop])
    ).values(),
  ];

  const results = await Promise.all(
    uniqueCrops.map(async (crop) => {
      const [translatedName, translatedDescription] =
        await Promise.all([
          crop.crop_name
            ? translateText(crop.crop_name, appLanguage, "auto")
            : "",
          crop.description
            ? translateText(crop.description, appLanguage, "auto")
            : "",
        ]);

      return {
        id: String(crop.id),
        name: translatedName || crop.crop_name || "",
        description:
          translatedDescription || crop.description || "",
      };
    })
  );

  setTranslatedCropNames(
    Object.fromEntries(results.map((item) => [item.id, item.name]))
  );

  setTranslatedCropDescriptions(
    Object.fromEntries(
      results.map((item) => [item.id, item.description])
    )
  );
};

  const loadCrops = async () => {
    try {
      const response = await api.get("/crops");
      const data = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.crops)
        ? response.data.crops
        : [];

      setCrops(data);
    } catch (error) {
      console.error("Crop error:", error);
      setCrops([]);
    }
  };

  const loadOrders = async () => {
    const email = getBuyerEmail();

    if (!email) {
      setOrdersCount(0);
      return;
    }

    try {
      const response = await api.get(
        `/buyer-orders/${encodeURIComponent(email)}`
      );

      setOrdersCount(
        Array.isArray(response.data)
          ? response.data.length
          : Array.isArray(response.data?.orders)
          ? response.data.orders.length
          : 0
      );
    } catch (error) {
      console.error("Orders error:", error);
    }
  };

  const loadWeather = () => {
    if (!navigator.geolocation) {
      setWeatherError(T("locationUnsupported"));
      setWeatherLoading(false);
      return;
    }

    setWeatherLoading(true);
    setWeatherError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await api.get("/weather", {
            params: { lat: latitude, lon: longitude },
          });

          setWeather(response.data);
          setWeatherError("");
        } catch (error) {
          console.error("Buyer weather error:", error.response?.data || error);
          setWeatherError(
            error.response?.data?.error || T("weatherFailed")
          );
        } finally {
          setWeatherLoading(false);
        }
      },
      (error) => {
        console.error("Buyer location error:", error.message);
        setWeatherError(T("weatherLocation"));
        setWeatherLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const findNearbyCrops = () => {
    if (!navigator.geolocation) {
      setNearbyError(T("locationUnsupported"));
      return;
    }

    setNearbyLoading(true);
    setNearbyError("");
    setNearbySearched(false);
    setNearbyCrops([]);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setBuyerLocation({ latitude, longitude });

        try {
          const response = await api.get("/nearby-crops", {
            params: {
              lat: latitude,
              lon: longitude,
              radius: Number(nearbyRadius),
            },
          });

          const data = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.crops)
            ? response.data.crops
            : [];

          setNearbyCrops(data);
          setNearbySearched(true);
        } catch (error) {
          console.error(
            "Nearby crop search error:",
            error.response?.data || error
          );

          const backendMessage =
            error.response?.data?.error ||
            error.response?.data?.message;

          setNearbyError(
            backendMessage
              ? await translateText(backendMessage, appLanguage)
              : T("nearbyFailed")
          );
        } finally {
          setNearbyLoading(false);
        }
      },
      (error) => {
        console.error("Buyer location error:", error.message);

        const errorMessages = {
          1: T("locationDenied"),
          2: T("locationUnavailable"),
          3: T("locationTimeout"),
        };

        setNearbyError(errorMessages[error.code] || T("locationFailed"));
        setNearbyLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  useEffect(() => {
  mountedRef.current = true;

  setVoiceMessage(voiceT("help"));
  loadCrops();
  loadOrders();
  loadWeather();

  return () => {
    mountedRef.current = false;

    // Invalidate any pending voice command.
    voiceRequestIdRef.current += 1;

    // Reset voice-processing flags.
    voiceProcessingRef.current = false;
    voiceCommandHandledRef.current = false;

    // Stop the active microphone session.
    try {
      recognitionRef.current?.abort();
    } catch (error) {
      console.log("Voice cleanup:", error);
    }

    recognitionRef.current = null;

    // Stop any ongoing spoken response.
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

    useEffect(() => {
      setVoiceMessage(voiceT("help"));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [language]);

    useEffect(() => {
      translateCropNames([...crops, ...nearbyCrops]);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [crops, nearbyCrops, appLanguage]);

    useEffect(() => {
      let active = true;

      const translateWeather = async () => {
        if (!weather?.weather || appLanguage === "en") {
          setWeatherDescription(weather?.weather || "");
          return;
        }

        const result = await translateText(
          weather.weather,
          appLanguage,
          "auto"
        );

        if (active) setWeatherDescription(result);
      };

      translateWeather();

      return () => {
        active = false;
      };
    }, [weather, appLanguage]);

    const scrollToCrops = () => {
      document.getElementById("buyer-crops-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const resetCheckout = () => {
      setCheckoutStep(0);
      setSelectedCrop(null);
      setSelectedQuantity("1");
      setCheckoutError("");
      setLastOrder(null);
    };

    const cancelCheckout = () => {
      resetCheckout();
      scrollToCrops();
    };

    const startCheckout = (crop, quantity = "1") => {
      if (!getBuyerEmail()) {
        speak(voiceT("loginAgain"), () => navigate("/login"));
        return;
      }

      if (!crop) {
        speak(voiceT("noCrop"));
        return;
      }

      setSelectedCrop(crop);
      setSelectedQuantity(String(quantity));
      setCheckoutError("");
      setCheckoutStep(1);

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const validateQuantity = () => {
      const quantity = Number(selectedQuantity);
      const stock = Number(selectedCrop?.quantity);
      const price = Number(selectedCrop?.price);

      if (!Number.isFinite(quantity) || quantity <= 0) {
        setCheckoutError(voiceT("invalidQuantity"));
        return false;
      }

      if (!Number.isFinite(stock) || stock < 0) {
        setCheckoutError(voiceT("stockError"));
        return false;
      }

      if (quantity > stock) {
        setCheckoutError(
          `${voiceT("onlyAvailable")} ${stock} ${voiceT("kgAvailable")}`
        );
        return false;
      }

      if (!Number.isFinite(price) || price < 0) {
        setCheckoutError(voiceT("invalidPrice"));
        return false;
      }

      return true;
    };

    const continueToAddress = () => {
      setCheckoutError("");
      if (!validateQuantity()) return;

      setCheckoutStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const updateAddress = (field, value) => {
      setAddress((previous) => ({ ...previous, [field]: value }));
    };

    const fullDeliveryAddress = () => {
      const location = [
        address.house,
        address.street,
        address.city,
        address.state,
        address.pincode,
      ]
        .map((line) => line.trim())
        .filter(Boolean)
        .join(", ");

      const instructions = address.instructions.trim();

      return instructions
        ? `${location}\n${T("deliveryInstructions")}: ${instructions}`
        : location;
    };

    const validateAddress = () => {
      const requiredFields = [
        ["full_name", "enterNameError"],
        ["phone", "enterPhoneError"],
        ["house", "enterHouseError"],
        ["street", "enterStreetError"],
        ["city", "enterCityError"],
        ["state", "enterStateError"],
        ["pincode", "enterPincodeError"],
      ];

      for (const [field, messageKey] of requiredFields) {
        if (!address[field].trim()) {
          setCheckoutError(T(messageKey));
          return false;
        }
      }

      const phoneDigits = address.phone.replace(/\D/g, "");

      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        setCheckoutError(T("invalidPhone"));
        return false;
      }

      if (!/^\d{6}$/.test(address.pincode.trim())) {
        setCheckoutError(T("invalidPincode"));
        return false;
      }

      return true;
    };

    const continueToReview = () => {
      setCheckoutError("");

      if (!validateQuantity() || !validateAddress()) return;

      setCheckoutStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const placeOrder = async () => {
      const email = getBuyerEmail();

      if (!email) {
        setCheckoutError(voiceT("loginAgain"));
        return;
      }

      if (!selectedCrop || processingRef.current) return;
      if (!validateQuantity() || !validateAddress()) return;

      processingRef.current = true;
      setProcessingOrder(true);
      setCheckoutError("");

      try {
        const latest = await api.get("/crops");
        const latestCrops = Array.isArray(latest.data)
          ? latest.data
          : Array.isArray(latest.data?.crops)
          ? latest.data.crops
          : [];

        const currentCrop = latestCrops.find(
          (item) => String(item.id) === String(selectedCrop.id)
        );

        if (!currentCrop) {
          setCrops(latestCrops);
          setCheckoutError(voiceT("unavailable"));
          setCheckoutStep(1);
          return;
        }

        const quantity = Number(selectedQuantity);
        const available = Number(currentCrop.quantity);
        const price = Number(currentCrop.price);

        if (!Number.isFinite(available) || available < 0 || quantity > available) {
          setCrops(latestCrops);
          setSelectedCrop(currentCrop);
          setCheckoutError(voiceT("stockChanged"));
          setCheckoutStep(1);
          return;
        }

        if (!Number.isFinite(price) || price < 0) {
          setCheckoutError(voiceT("invalidPrice"));
          return;
        }

        const total = quantity * price;
        const deliveryAddress = fullDeliveryAddress();

        const response = await api.post("/place-order", {
          buyer_email: email,
          farmer_email: currentCrop.farmer_email,
          crop_id: currentCrop.id,
          quantity,
          total_price: total,
          delivery_address: deliveryAddress,
          payment_method: "COD",
          payment_status: "Pending",
        });

        setLastOrder({
          id: response.data?.order_id || response.data?.id || null,
          crop_name: currentCrop.crop_name,
          quantity,
          total,
          delivery_address: deliveryAddress,
          payment_method: "COD",
          payment_status: "Pending",
        });

        setCheckoutStep(4);
        await Promise.all([loadOrders(), loadCrops()]);
        speak(voiceT("orderSuccess"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.error("Order error:", error);

        const backendMessage =
          error.response?.data?.message ||
          error.response?.data?.error;

        setCheckoutError(
          backendMessage
            ? await translateText(backendMessage, appLanguage)
            : voiceT("orderFailed")
        );
      } finally {
        processingRef.current = false;
        setProcessingOrder(false);
      }
    };

    const buyCrop = (crop) => {
      if (!getBuyerEmail()) {
        speak(voiceT("loginAgain"), () => navigate("/login"));
        return;
      }

      startCheckout(crop, "1");
    };

    const beginVoicePurchase = (crop, quantity) => {
      const amount = Number(quantity);
      const available = Number(crop?.quantity);
      const price = Number(crop?.price);

      if (!crop) return speak(voiceT("noCrop"));

      if (!Number.isFinite(amount) || amount <= 0) {
        return speak(voiceT("invalidQuantity"));
      }

      if (!Number.isFinite(available) || available < 0) {
        return speak(voiceT("stockError"));
      }

      if (amount > available) {
        return speak(
          `${voiceT("onlyAvailable")} ${available} ${voiceT("kgAvailable")}`
        );
      }

      if (!Number.isFinite(price) || price < 0) {
        return speak(voiceT("invalidPrice"));
      }

      startCheckout(crop, String(amount));

      const total = amount * price;

      const translatedCropName =
    translatedCropNames[String(crop.id)] || crop.crop_name;

  const promptText =
    appLanguage === "hi"
      ? `आपने ${translatedCropName} ${amount} किलोग्राम चुना है। कुल कीमत ${total.toFixed(2)} रुपये है। अब डिलीवरी पता भरकर ऑर्डर पूरा करें।`
      : appLanguage === "kn"
      ? `ನೀವು ${translatedCropName} ${amount} ಕಿಲೋಗ್ರಾಂ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ. ಒಟ್ಟು ಬೆಲೆ ${total.toFixed(2)} ರೂಪಾಯಿ. ಈಗ ಡೆಲಿವರಿ ವಿಳಾಸ ನೀಡಿ ಆರ್ಡರ್ ಪೂರ್ಣಗೊಳಿಸಿ.`
      : `You selected ${amount} kilograms of ${translatedCropName}. The total is ${total.toFixed(2)} rupees. Please enter your delivery address to continue checkout.`;

  speak(promptText);
    };
    
  const handleVoiceCommand = async (spokenText) => {
      if (voiceProcessingRef.current) return;

  const requestId = ++voiceRequestIdRef.current;
  voiceProcessingRef.current = true;

  const isRequestActive = () =>
    mountedRef.current &&
    requestId === voiceRequestIdRef.current;

  try {
    const originalCommand = normalizeText(spokenText);
    let command = originalCommand;

    setVoiceText(spokenText);

    if (appLanguage !== "en") {
      try {
        const response = await api.post("/translate", {
          text: spokenText,
          source: appLanguage,
          target: "en",
        });

        command = normalizeText(response.data.translated);
      } catch (error) {
        console.error("Voice translation failed:", error);
      }
    }
    if (!isRequestActive()) return;

    if (!command && !originalCommand) {
      return speak(voiceT("notUnderstood"));
    }

    const commands = [...new Set([command, originalCommand].filter(Boolean))];

    const showCropsCommands = [
      "show available crops",
      "show crops",
      "show all crops",
      "show all products",
      "show available products",
      "open marketplace",
      "all crops",
      "सभी फसलें दिखाओ",
      "सभी फसल दिखाओ",
      "सभी फसलें",
      "सभी फसल",
      "फसल दिखाओ",
      "फसलें दिखाओ",
      "उपलब्ध फसलें दिखाओ",
      "सभी उत्पाद दिखाओ",
      "ಎಲ್ಲಾ ಬೆಳೆಗಳನ್ನು ತೋರಿಸು",
      "ಎಲ್ಲಾ ಬೆಳೆ ತೋರಿಸು",
      "ಎಲ್ಲಾ ಬೆಳೆಗಳು",
      "ಬೆಳೆಗಳನ್ನು ತೋರಿಸು",
      "ಬೆಳೆ ತೋರಿಸು",
      "ಲಭ್ಯವಿರುವ ಬೆಳೆಗಳನ್ನು ತೋರಿಸು",
      "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳನ್ನು ತೋರಿಸು",
    ];

    if (
      commands.some(
        (text) =>
          /\bhelp\b|\bwhat can you do\b|\bvoice commands\b|\bcommands\b/.test(text) ||
          text.includes("मदद") ||
          text.includes("सहायता") ||
          text.includes("ಸಹಾಯ")
      )
    ) {
      return speak(voiceT("help"));
    }

    
  // Weather command - shared by buyers and farmers
  if (
    commands.some(
      (text) =>
        text.includes("weather") ||
        text.includes("मौसम") ||
        text.includes("ಹವಾಮಾನ")
    )
  ) {
    speak(voiceT("openingWeather"), () => {
      navigate("/weather");
    });
    return;
  }

  // My Orders command - buyer only
  if (
    commands.some(
      (text) =>
        text.includes("my orders") ||
        text.includes("show orders") ||
        text.includes("show my order") ||
        text.includes("track my order") ||
        text.includes("order status") ||
        text.includes("मेरे ऑर्डर") ||
        text.includes("ऑर्डर दिखाओ") ||
        text.includes("ನನ್ನ ಆರ್ಡರ್") ||
        text.includes("ಆರ್ಡರ್ ತೋರಿಸು")
    )
  ) {
    const role = sessionStorage.getItem("userRole")?.toLowerCase();

    if (role !== "buyer") {
      speak("This option is available for buyers only.");
      return;
    }

    speak(voiceT("openingOrders"), () => {
      navigate("/buyer-orders");
    });
    return;
  }

    if (
      commands.some(
        (text) =>
          text.includes("my profile") ||
          text.includes("open profile") ||
          text.includes("प्रोफाइल") ||
          text.includes("ನನ್ನ ಪ್ರೊಫೈಲ್")
      )
    ) {
      speak(voiceT("openingProfile"), () => navigate("/profile"));
      return;
    }

    
  if (
    commands.some(
      (text) =>
        text.includes("open dashboard") ||
        text.includes("go to dashboard") ||
        text === "dashboard" ||
        text === "home" ||
        text.includes("मुख्य पृष्ठ") ||
        text.includes("डैशबोर्ड") ||
        text.includes("ಡ್ಯಾಶ್‌ಬೋರ್ಡ್")
    )
  ) {
    const role = sessionStorage.getItem("userRole")?.toLowerCase();

    if (role !== "buyer") {
      speak("You are not logged in as a buyer.");
      return;
    }

    navigate("/buyer-dashboard");
    return speak(voiceT("dashboard"));
  }


    const shouldShowCrops = commands.some((text) =>
      showCropsCommands.some((phrase) =>
        text.includes(normalizeText(phrase))
      )
    );

    if (shouldShowCrops) {
      setSearch("");
      scrollToCrops();
      return speak(voiceT("showCrops"));
    }

    // Purchase command patterns for English, Hindi and Kannada.
    const purchasePatterns = [
      {
        regex: /^(?:buy|order|purchase|get)\s+(\d+(?:\.\d+)?)\s*(?:kg|kgs|kilograms?|kilos?)\s+(?:of\s+)?(.+)$/,
        quantityFirst: true,
      },
      {
        regex: /^(\d+(?:\.\d+)?)\s*(?:kg|kgs|kilograms?|kilos?)\s+(.+?)(?:\s+(?:buy|order|purchase|get))?$/,
        quantityFirst: true,
      },
      {
        regex: /^(\d+(?:\.\d+)?)\s*(?:किलो|किलोग्राम|केजी)\s+(.+?)(?:\s*(?:खरीदो|खरीदें|खरीदना है|ऑर्डर करो|मंगाओ))?$/,
        quantityFirst: true,
      },
      {
        regex: /^(.+?)\s+(\d+(?:\.\d+)?)\s*(?:किलो|किलोग्राम|केजी)\s*(?:खरीदो|खरीदें|ऑर्डर करो|मंगाओ)$/,
        quantityFirst: false,
      },
      {
        regex: /^(?:खरीदो|खरीदें|ऑर्डर करो|मंगाओ)\s+(\d+(?:\.\d+)?)\s*(?:किलो|किलोग्राम|केजी)\s+(.+)$/,
        quantityFirst: true,
      },
      {
        regex: /^(\d+(?:\.\d+)?)\s*(?:ಕೆಜಿ|ಕಿಲೋ|ಕಿಲೋಗ್ರಾಂ)\s+(.+?)(?:\s*(?:ಖರೀದಿಸು|ಖರೀದಿಸಿ|ಖರೀದಿಸಬೇಕು|ಆರ್ಡರ್ ಮಾಡು))?$/,
        quantityFirst: true,
      },
      {
        regex: /^(.+?)\s+(\d+(?:\.\d+)?)\s*(?:ಕೆಜಿ|ಕಿಲೋ|ಕಿಲೋಗ್ರಾಂ)\s*(?:ಖರೀದಿಸು|ಖರೀದಿಸಿ|ಆರ್ಡರ್ ಮಾಡು)$/,
        quantityFirst: false,
      },
      {
        regex: /^(?:ಖರೀದಿಸು|ಖರೀದಿಸಿ|ಆರ್ಡರ್ ಮಾಡು)\s+(\d+(?:\.\d+)?)\s*(?:ಕೆಜಿ|ಕಿಲೋ|ಕಿಲೋಗ್ರಾಂ)\s+(.+)$/,
        quantityFirst: true,
      },
    ];

    let purchaseMatch = null;
    let matchedPattern = null;
    let matchedCommand = "";

    for (const candidate of commands) {
      for (const pattern of purchasePatterns) {
        const match = candidate.match(pattern.regex);

        if (match) {
          purchaseMatch = match;
          matchedPattern = pattern;
          matchedCommand = candidate;
          break;
        }
      }

      if (purchaseMatch) break;
    }

    if (purchaseMatch) {
      const quantity = Number(
        matchedPattern.quantityFirst
          ? purchaseMatch[1]
          : purchaseMatch[2]
      );

      let cropName = matchedPattern.quantityFirst
        ? purchaseMatch[2]
        : purchaseMatch[1];

      cropName = cropName
        .replace(/\b(please|now|for me|of|buy|order|purchase|get)\b/g, "")
        .replace(
          /खरीदो|खरीदें|खरीदना है|खरीदना|ऑर्डर करो|मंगाओ|कृपया|प्लीज/g,
          ""
        )
        .replace(
          /ಖರೀದಿಸು|ಖರೀದಿಸಿ|ಖರೀದಿಸಬೇಕು|ಆರ್ಡರ್ ಮಾಡು|ದಯವಿಟ್ಟು/g,
          ""
        )
        .replace(/^(का|की|के)\s+/g, "")
        .replace(/\s+/g, " ")
        .trim();

      if (!quantity || quantity <= 0 || !cropName) {
        return speak(voiceT("notUnderstood"));
      }

      const crop = await findCropByVoice(cropName);
      if (!isRequestActive()) return;

      if (!crop) {
        setSearch(cropName);
        scrollToCrops();
        return speak(voiceT("noCrop"));
      }

      return beginVoicePurchase(crop, quantity);
    }

    // Search commands.
    const searchPatterns = [
      /^(?:can you\s+)?(?:search for|search|find|find me|show me|look for)\s+(.+)$/,
      /^i want\s+(.+)$/,
      /^i am looking for\s+(.+)$/,
      /^where can i find\s+(.+)$/,
      /^(?:खोजो|ढूंढो|ढूँढो|खोजिए|खोजें|मुझे दिखाओ|मुझे चाहिए)\s+(.+)$/,
      /^(?:ಹುಡುಕು|ಹುಡುಕಿ|ಹುಡುಕಿಕೊಡು|ಹುಡುಕಿ ಕೊಡಿ|ನನಗೆ ಬೇಕು|ತೋರಿಸು)\s+(.+)$/,
    ];

    let searchTerm = "";

    for (const candidate of commands) {
      for (const pattern of searchPatterns) {
        const match = candidate.match(pattern);

        if (match?.[1]) {
          searchTerm = match[1].trim();
          break;
        }
      }

      if (searchTerm) break;
    }

    // Dynamically match any crop from the database.
    if (!searchTerm) {
      const cropMatches = await Promise.all(
        crops.map(async (crop) => ({
          crop,
          names: await getCropVoiceNames(crop),
        }))
      );
      if (!isRequestActive()) return;

      const matchingCrop = cropMatches
        .filter(({ names }) =>
          names.some((name) =>
            commands.some(
              (text) => text === name || text.includes(name)
            )
          )
        )
        .sort((a, b) => {
          const aLength = Math.max(
            ...a.names.map((name) => name.length)
          );
          const bLength = Math.max(
            ...b.names.map((name) => name.length)
          );

          return bLength - aLength;
        })[0];

      if (matchingCrop) {
        searchTerm = matchingCrop.crop.crop_name;
      }
    }

    if (searchTerm) {
      const crop = await findCropByVoice(searchTerm);
      if (!isRequestActive()) return;
      const term = crop?.crop_name || searchTerm;

      setSearch(term);
      scrollToCrops();

      const response =
        appLanguage === "hi"
          ? `${term} खोज रही हूँ।`
          : appLanguage === "kn"
          ? `${term} ಹುಡುಕುತ್ತಿದ್ದೇನೆ.`
          : `${voiceT("searching")} ${term}.`;

      return speak(response);
    }

        return speak(voiceT("notUnderstood"));
  } catch (error) {
    console.error("Voice command processing failed:", error);

    if (isRequestActive()) {
      speak(voiceT("notUnderstood"));
    }
  } finally {
    if (requestId === voiceRequestIdRef.current) {
      voiceProcessingRef.current = false;
    }
  }
};

   const startVoiceAssistant = async () => {
  if (
  listening ||
  processingOrder ||
  voiceProcessingRef.current ||
  recognitionRef.current
) return;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  const SpeechRecognitionAPI =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognitionAPI) {
    speak(voiceT("voiceUnavailable"));
    return;
  }

  const recognition = new SpeechRecognitionAPI();

  const voiceLanguageMap = {
    en: "en-IN",
    hi: "hi-IN",
    kn: "kn-IN",
  };

  recognition.lang = voiceLanguageMap[appLanguage] || "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 5;

  recognitionRef.current = recognition;
  voiceCommandHandledRef.current = false;

  recognition.onstart = () => {
  if (recognitionRef.current !== recognition) return;

  setListening(true);
  setVoiceMessage(voiceT("listening"));
};

recognition.onresult = async (event) => {
  if (
    recognitionRef.current !== recognition ||
    voiceCommandHandledRef.current
  ) {
    return;
  }

  const result = event.results[event.resultIndex];

  const spokenText = result?.[0]?.transcript?.trim() || "";

  if (!spokenText) {
    speak(voiceT("noSpeech"));
    return;
  }

  voiceCommandHandledRef.current = true;
  setVoiceText(spokenText);

  try {
    await handleVoiceCommand(spokenText);
  } catch (error) {
    console.error("Voice command processing failed:", error);
    speak(voiceT("notUnderstood"));
  }
};

recognition.onerror = (event) => {
  if (recognitionRef.current !== recognition) return;

  console.error("Voice recognition error:", event.error);

  if (
    event.error === "not-allowed" ||
    event.error === "service-not-allowed"
  ) {
    speak(voiceT("micDenied"));
  } else if (event.error === "no-speech") {
    speak(voiceT("noSpeech"));
  } else if (event.error === "network") {
    speak(voiceT("notUnderstood"));
  } else if (event.error !== "aborted") {
    speak(voiceT("notUnderstood"));
  }
};

recognition.onend = () => {
  if (recognitionRef.current !== recognition) return;

  recognitionRef.current = null;
  setListening(false);
};

try {
  recognition.start();
} catch (error) {
  console.error("Could not start voice recognition:", error);

  if (recognitionRef.current === recognition) {
    recognitionRef.current = null;
  }

    setListening(false);
  speak(voiceT("notUnderstood"));
  }
};                                                 

    const logout = () => {
      voiceRequestIdRef.current += 1;
voiceProcessingRef.current = false;
voiceCommandHandledRef.current = false;

const activeRecognition = recognitionRef.current;
recognitionRef.current = null;

try {
  activeRecognition?.abort();
} catch (error) {
  console.log("Logout voice cleanup:", error);
}

setListening(false);

if ("speechSynthesis" in window) {
  window.speechSynthesis.cancel();
}
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      sessionStorage.clear();

      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      localStorage.removeItem("userRole");
      localStorage.removeItem("email");
      localStorage.removeItem("name");

      navigate("/login");
    };

    const filtered = crops.filter((crop) =>
      normalizeText(crop.crop_name).includes(normalizeText(search))
    );

    const subtotal =
      Number(selectedCrop?.price || 0) * Number(selectedQuantity || 0);

    const StepHeader = ({ number, title, description }) => (
      <div className="flex gap-3 items-start">
        <div className="h-10 w-10 rounded-full bg-green-100 text-green-800 flex items-center justify-center font-bold shrink-0">
          {number}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
      </div>
    );

    const renderCheckout = () => {
      if (checkoutStep === 0) return null;

      if (checkoutStep === 4) {
        return (
          <div className="max-w-3xl mx-auto px-6 lg:px-10 py-10">
            <div className="bg-white rounded-3xl shadow-lg border border-green-100 p-8 text-center">
              <CheckCircle size={64} className="text-green-600 mx-auto" />
              <h2 className="text-3xl font-bold text-gray-800 mt-4">
                {T("orderSuccessTitle")}
              </h2>
              <p className="text-gray-600 mt-2">
                {T("orderSuccessDescription")}
              </p>

              {lastOrder && (
                <div className="mt-6 text-left bg-green-50 rounded-2xl p-5 space-y-2">
                  {lastOrder.id && (
                    <p>
                      <strong>{T("orderId")}:</strong> {lastOrder.id}
                    </p>
                  )}
                  <p>
                    <strong>{T("crop")}:</strong> {cropDisplayName(selectedCrop) || lastOrder.crop_name}
                  </p>
                  <p>
                    <strong>{T("quantity")}:</strong> {lastOrder.quantity} Kg
                  </p>
                  <p>
                    <strong>{T("total")}:</strong> ₹{lastOrder.total.toFixed(2)}
                  </p>
                  <p>
                    <strong>{T("payment")}:</strong> {T("cod")}
                  </p>
                  <p>
                    <strong>{T("paymentStatus")}:</strong> {T("pending")}
                  </p>
                  <p>
                    <strong>{T("deliveryAddressLabel")}:</strong>
                  </p>
                  <p className="whitespace-pre-line text-gray-700">
                    {lastOrder.delivery_address}
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
                <button
                  onClick={() => {
                    resetCheckout();
                    scrollToCrops();
                  }}
                  className="rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3"
                >
                  {T("continueShopping")}
                </button>
                <button
                  onClick={() => navigate("/buyer-orders")}
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3"
                >
                  {T("trackOrder")}
                </button>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="max-w-4xl mx-auto px-6 lg:px-10 py-8">
          <button
            onClick={cancelCheckout}
            className="flex items-center gap-2 text-green-700 hover:text-green-900 font-semibold mb-6"
          >
            <ArrowLeft size={18} />
            {T("backMarketplace")}
          </button>

          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-8">
            <div className="flex flex-wrap gap-2 mb-8">
              {[
                T("selectQuantity"),
                T("deliveryAddress"),
                T("reviewPayment"),
              ].map((step, index) => (
                <div
                  key={index}
                  className={`px-3 py-2 rounded-full text-sm font-semibold ${
                    checkoutStep === index + 1
                      ? "bg-green-700 text-white"
                      : checkoutStep > index + 1
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {index + 1}. {step}
                </div>
              ))}
            </div>

            {checkoutError && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
                {checkoutError}
              </div>
            )}

            {checkoutStep === 1 && (
              <div className="space-y-6">
                <StepHeader
                  number="1"
                  title={T("selectQuantityTitle")}
                  description={T("selectQuantityDescription")}
                />

                {selectedCrop && (
                  <div className="flex gap-4 bg-gray-50 rounded-2xl p-4">
                    {selectedCrop.image_url || selectedCrop.image ? (
                      <img
                        src={getImageUrl(
                          selectedCrop.image_url || selectedCrop.image
                        )}
                        alt={selectedCrop.crop_name}
                        className="w-24 h-24 object-cover rounded-xl"
                      />
                    ) : (
                      <div className="w-24 h-24 bg-green-100 rounded-xl flex items-center justify-center">
                        <Package className="text-green-700" size={34} />
                      </div>
                    )}

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800">
                        {cropDisplayName(selectedCrop)}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        {T("farmer")}:{" "}
                        {selectedCrop.farmer_name ||
                          selectedCrop.farmer_email ||
                          T("localFarmer")}
                      </p>
                      <p className="text-green-700 font-bold mt-2">
                        ₹{Number(selectedCrop.price).toFixed(2)} / Kg
                      </p>
                      <p className="text-sm text-gray-500">
                        {T("available")}: {selectedCrop.quantity} Kg
                      </p>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("quantityKg")}
                  </label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    max={selectedCrop?.quantity}
                    value={selectedQuantity}
                    onChange={(event) => {
                      setSelectedQuantity(event.target.value);
                      setCheckoutError("");
                    }}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="bg-green-50 rounded-xl p-4 flex justify-between items-center">
                  <span className="text-gray-700 font-medium">
                    {T("estimatedTotal")}
                  </span>
                  <span className="text-2xl font-bold text-green-800">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={continueToAddress}
                  className="w-full bg-green-700 hover:bg-green-800 text-white rounded-xl py-3 font-semibold"
                >
                  {T("continueAddress")}
                </button>
              </div>
            )}

          {checkoutStep === 2 && (
            <div className="space-y-6">
              <StepHeader
                number="2"
                title={T("enterAddress")}
                description={T("addressDescription")}
              />

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("fullName")}
                  </label>
                  <input
                    value={address.full_name}
                    onChange={(e) => updateAddress("full_name", e.target.value)}
                    autoComplete="name"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("enterFullName")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("phone")}
                  </label>
                  <input
                    type="tel"
                    value={address.phone}
                    onChange={(e) => updateAddress("phone", e.target.value)}
                    autoComplete="tel"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("enterPhone")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("house")}
                  </label>
                  <input
                    value={address.house}
                    onChange={(e) => updateAddress("house", e.target.value)}
                    autoComplete="address-line1"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("housePlaceholder")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("street")}
                  </label>
                  <input
                    value={address.street}
                    onChange={(e) => updateAddress("street", e.target.value)}
                    autoComplete="address-line2"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("streetPlaceholder")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("city")}
                  </label>
                  <input
                    value={address.city}
                    onChange={(e) => updateAddress("city", e.target.value)}
                    autoComplete="address-level2"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("city").replace(" *", "")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("state")}
                  </label>
                  <input
                    value={address.state}
                    onChange={(e) => updateAddress("state", e.target.value)}
                    autoComplete="address-level1"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("state").replace(" *", "")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("pincode")}
                  </label>
                  <input
                    inputMode="numeric"
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) =>
                      updateAddress(
                        "pincode",
                        e.target.value.replace(/\D/g, "").slice(0, 6)
                      )
                    }
                    autoComplete="postal-code"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    placeholder={T("pincodePlaceholder")}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {T("instructions")}
                </label>
                <textarea
                  rows={3}
                  value={address.instructions}
                  onChange={(e) =>
                    updateAddress("instructions", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                  placeholder={T("instructionsPlaceholder")}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setCheckoutError("");
                    setCheckoutStep(1);
                  }}
                  className="sm:w-1/3 border border-gray-300 rounded-xl py-3 font-semibold text-gray-700"
                >
                  {T("back")}
                </button>
                <button
                  onClick={continueToReview}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-xl py-3 font-semibold"
                >
                  {T("reviewOrder")}
                </button>
              </div>
            </div>
          )}

          {checkoutStep === 3 && (
            <div className="space-y-6">
              <StepHeader
                number="3"
                title={T("reviewTitle")}
                description={T("reviewDescription")}
              />

              <div className="border border-gray-200 rounded-2xl overflow-hidden">
                <div className="bg-gray-50 p-4 font-bold text-gray-800">
                  {T("orderSummary")}
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">{T("crop")}</span>
                    <span className="font-semibold text-right">
                      {cropDisplayName(selectedCrop)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">{T("quantity")}</span>
                    <span className="font-semibold">
                      {selectedQuantity} Kg
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">{T("pricePerKg")}</span>
                    <span>
                      ₹{Number(selectedCrop?.price || 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between gap-4">
                    <span className="font-bold text-gray-800">
                      {T("total")}
                    </span>
                    <span className="text-2xl font-bold text-green-800">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-2xl p-5">
                <div className="flex gap-3 items-start">
                  <MapPin className="text-green-700 mt-1" size={22} />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">
                      {T("deliveryAddressLabel")}
                    </h3>
                    <p className="mt-2 font-semibold">{address.full_name}</p>
                    <p className="text-gray-600">{address.phone}</p>
                    <p className="text-gray-600 mt-1 whitespace-pre-line">
                      {fullDeliveryAddress()}
                    </p>
                    <button
                      onClick={() => {
                        setCheckoutError("");
                        setCheckoutStep(2);
                      }}
                      className="text-green-700 font-semibold text-sm mt-3 hover:underline"
                    >
                      {T("editAddress")}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border border-green-200 bg-green-50 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <CreditCard className="text-green-700 mt-1" size={23} />
                  <div>
                    <h3 className="font-bold text-gray-800">
                      {T("paymentMethod")}
                    </h3>
                    <p className="font-semibold text-green-800 mt-1">
                      {T("cod")}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {T("paymentPending")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setCheckoutError("");
                    setCheckoutStep(2);
                  }}
                  disabled={processingOrder}
                  className="sm:w-1/3 border border-gray-300 rounded-xl py-3 font-semibold text-gray-700 disabled:opacity-50"
                >
                  {T("back")}
                </button>
                <button
                  onClick={placeOrder}
                  disabled={processingOrder}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-xl py-3 font-semibold disabled:opacity-50"
                >
                  {processingOrder ? T("placingOrder") : T("placeOrder")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {checkoutStep > 0 ? (
        <>
          <div className="bg-gradient-to-r from-green-800 to-green-600 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold">🌾 FarmConnect AI</h1>
                <p className="text-green-100 mt-1">
                  {T("secureCheckout")} {buyerName}
                </p>
              </div>
              <button
                onClick={() => navigate("/buyer-orders")}
                className="bg-white text-green-700 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
              >
                <ShoppingCart size={19} />
                {T("myOrders")} ({ordersCount})
              </button>
            </div>
          </div>

          {renderCheckout()}
        </>
      ) : (
        <>
          <div className="bg-gradient-to-r from-green-800 to-green-600 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col lg:flex-row justify-between items-center gap-5">
              <div>
                <h1 className="text-3xl font-bold">🌾 FarmConnect AI</h1>
                <p className="text-green-100 mt-1">
                  {T("welcomeBack")},{" "}
                  <span className="font-bold">{buyerName}</span> 👋
                </p>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => navigate("/buyer-orders")}
                  className="bg-white text-green-700 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
                >
                  <ShoppingCart size={19} />
                  {T("myOrders")}
                </button>

                <button
                  onClick={() => navigate("/profile")}
                  className="bg-white text-green-700 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
                >
                  <User size={19} />
                  {T("profile")}
                </button>

                <button
                  onClick={() => navigate("/help-support")}
                  className="bg-white text-green-700 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
                >
                  <CircleHelp size={19} />
                  {T("helpSupport")}
                </button>

                <button
                  onClick={logout}
                  className="bg-red-500 hover:bg-red-600 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
                >
                  <LogOut size={19} />
                  {T("logout")}
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-8">
            <div className="bg-gradient-to-r from-green-500 to-green-700 rounded-3xl text-white p-8 lg:p-10 shadow-xl">
              <p className="text-green-100 font-semibold mb-2">
                {T("directFarmMarket")}
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold">
                {T("buyFreshCrops")} 🌾
              </h2>
              <p className="mt-4 text-green-100 text-lg max-w-2xl">
                {T("discoverCrops")}
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 p-3 rounded-xl">
                  <Sparkles className="text-green-700" size={28} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {T("voiceAssistant")}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {T("voiceDescription")}
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 md:items-end">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("chooseLanguage")}
                  </label>
                  <select
  value={appLanguage}
  onChange={(event) => {
    const nextLanguage = event.target.value;

    voiceRequestIdRef.current += 1;
    voiceProcessingRef.current = false;
    voiceCommandHandledRef.current = false;

    const activeRecognition = recognitionRef.current;
    recognitionRef.current = null;

    try {
      activeRecognition?.abort();
    } catch (error) {
      console.log("Language change abort:", error);
    }

    setListening(false);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setAppLanguage(nextLanguage);
  }}
  className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white"
  disabled={listening || processingOrder}
>
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  </select>
                </div>

                <button
                  onClick={startVoiceAssistant}
                  disabled={
  listening ||
  processingOrder ||
  voiceProcessingRef.current
}
                  className={`px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 ${
                    listening
                      ? "bg-red-100 text-red-700"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  } disabled:opacity-50`}
                >
                  {listening ? <MicOff size={20} /> : <Mic size={20} />}
                  {listening ? T("listening") : T("speakCommand")}
                </button>
              </div>

              <div className="mt-4 bg-green-50 border border-green-100 rounded-xl p-4">
                <div className="flex gap-2 items-start">
                  <Volume2 size={20} className="text-green-700 mt-1 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-green-800">
                      {T("assistant")}
                    </p>
                    <p className="text-gray-700 mt-1">{voiceMessage}</p>
                    {voiceText && (
                      <p className="text-sm text-gray-500 mt-2">
                        {T("recognized")}: {voiceText}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-500 mt-4">{T("help")}</p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-8">
            <div className="grid md:grid-cols-3 gap-6">
              <button
                onClick={scrollToCrops}
                className="text-left bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl"
              >
                <Package size={40} className="text-green-600" />
                <h3 className="text-lg font-semibold mt-4">
                  {T("availableProducts")}
                </h3>
                <p className="text-4xl font-bold text-green-700 mt-2">
                  {crops.length}
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  {T("freshCrops")}
                </p>
              </button>

              <button
                onClick={() => navigate("/buyer-orders")}
                className="text-left bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl"
              >
                <ShoppingCart size={40} className="text-blue-600" />
                <h3 className="text-lg font-semibold mt-4">
                  {T("myOrders")}
                </h3>
                <p className="text-4xl font-bold text-blue-700 mt-2">
                  {ordersCount}
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  {T("trackPurchases")}
                </p>
              </button>

              <button
                onClick={() => navigate("/weather")}
                className="text-left bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl"
              >
                <Sun size={40} className="text-yellow-500" />
                <h3 className="text-lg font-semibold mt-4">
                  {T("weather")}
                </h3>
                <p className="text-4xl font-bold text-orange-500 mt-2">
                  {weatherLoading
                    ? "..."
                    : weather
                    ? `${Math.round(weather.temperature)}°C`
                    : "--°C"}
                </p>
                <p className="text-gray-700 text-sm mt-1 capitalize">
                  {weatherDescription || weatherError || T("currentWeather")}
                </p>
                {weather?.city && (
                  <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                    <MapPin size={14} />
                    {weather.city}
                  </p>
                )}
                {weather && (
                  <p className="text-gray-500 text-sm mt-1">
                    {T("humidityLabel")}: {weather.humidity}% ·{" "}
                    {T("windLabel")}: {weather.wind_speed} m/s
                  </p>
                )}
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-8">
            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <MessageCircle className="text-blue-700" size={28} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {T("supportRequests")}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                      {T("supportDescription")}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/my-support-requests")}
                  className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                  {T("viewRequests")} →
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-8">
            <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-green-100 p-3 rounded-xl">
                  <MapPin className="text-green-700" size={28} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {T("nearbyTitle")}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {T("nearbyDescription")}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {T("searchRadius")}
                  </label>
                  <select
                    value={nearbyRadius}
                    onChange={(event) => setNearbyRadius(event.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white"
                    disabled={nearbyLoading}
                  >
                    {[5, 10, 25, 50].map((radius) => (
                      <option key={radius} value={radius}>
                        {T("within")} {radius} km
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={findNearbyCrops}
                    disabled={nearbyLoading}
                    className="w-full sm:w-auto bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <MapPin size={18} />
                    {nearbyLoading ? T("findingCrops") : T("useLocation")}
                  </button>
                </div>
              </div>

              {buyerLocation && (
                <p className="text-xs text-gray-500 mt-3">
                  {T("yourLocation")}: {buyerLocation.latitude.toFixed(5)},{" "}
                  {buyerLocation.longitude.toFixed(5)}
                </p>
              )}

              {nearbyError && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                  {nearbyError}
                </div>
              )}

              {nearbySearched && nearbyCrops.length === 0 && !nearbyError && (
                <div className="mt-5 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-yellow-800">
                  {T("noNearbyCrops")} {nearbyRadius} km.{" "}
                  {T("tryLargerRadius")}
                </div>
              )}

              {nearbyCrops.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-bold text-gray-800 mb-4">
                    {T("nearbyCrops")} ({nearbyCrops.length})
                  </h3>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {nearbyCrops.map((crop) => (
                      <div
                        key={crop.id}
                        className="border border-green-100 rounded-2xl overflow-hidden hover:shadow-lg transition bg-white"
                      >
                        {crop.image_url || crop.image ? (
                          <img
                            src={getImageUrl(crop.image_url || crop.image)}
                            alt={crop.crop_name}
                            className="w-full h-40 object-cover"
                          />
                        ) : (
                          <div className="h-40 bg-green-50 flex items-center justify-center">
                            <Package size={48} className="text-green-300" />
                          </div>
                        )}

                        <div className="p-5">
                          <h4 className="text-lg font-bold text-gray-800">
                            {cropDisplayName(crop)}
                            {crop.description && (
  <p className="text-sm text-gray-600 mt-2 line-clamp-3">
    {cropDisplayDescription(crop)}
  </p>
)}
                          </h4>

                          <p className="text-sm text-gray-500 mt-1">
                            {T("farmer")}:{" "}
                            {crop.farmer_name ||
                              crop.farmer_email ||
                              T("localFarmer")}
                          </p>

                          <div className="mt-3 flex items-center gap-2 text-sm text-blue-700">
                            <MapPin size={16} />
                            {Number(crop.distance_km).toFixed(2)} km {T("away")}
                          </div>

                          <p className="text-xl font-bold text-green-700 mt-3">
                            ₹{Number(crop.price).toFixed(2)}
                            <span className="text-sm font-normal text-gray-500">
                              {" "}/ Kg
                            </span>
                          </p>

                          <p className="text-sm text-gray-500 mt-1">
                            {T("available")}: {crop.quantity} Kg
                          </p>

                          <button
                            onClick={() => buyCrop(crop)}
                            disabled={Number(crop.quantity) <= 0}
                            className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            <ShoppingCart size={18} />
                            {T("buyDirectly")}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            id="buyer-crops-section"
            className="max-w-7xl mx-auto px-6 lg:px-10 mt-10 scroll-mt-6"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  {T("freshCrops")}
                </h2>
                <p className="text-gray-500 mt-1">
                  {T("buyDirectly")}
                </p>
              </div>
              <p className="text-gray-500">
                {filtered.length} {T("products")}
              </p>
            </div>

            <div className="relative max-w-md">
              <Search
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder={T("searchCrops")}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full border border-gray-200 bg-white rounded-xl py-3 pl-12 pr-4"
              />
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <Package size={60} className="mx-auto text-gray-300" />
                <h3 className="text-xl font-bold text-gray-700 mt-4">
                  {T("noCrops")}
                </h3>
                <p className="text-gray-500 mt-2">
                  {T("tryAnotherCrop")}
                </p>
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="mt-4 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold"
                  >
                    {T("showAllCrops")}
                  </button>
                )}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((crop) => (
                  <div
                    key={crop.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
                  >
                    {crop.image_url || crop.image ? (
                      <img
                        src={getImageUrl(crop.image_url || crop.image)}
                        alt={crop.crop_name}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="h-48 bg-green-50 flex items-center justify-center">
                        <Package size={60} className="text-green-300" />
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex justify-between items-start gap-3">
                        <h3 className="text-xl font-bold text-gray-800">
                          {cropDisplayName(crop)}
                          {crop.description && (
  <p className="text-sm text-gray-600 mt-2 line-clamp-3">
    {cropDisplayDescription(crop)}
  </p>
)}
                        </h3>
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                          {T("fresh")}
                        </span>
                      </div>

                      <p className="text-gray-500 mt-2">
                        {T("farmer")}:{" "}
                        {crop.farmer_name ||
                          crop.farmer_email ||
                          T("localFarmer")}
                      </p>

                      <p className="text-2xl font-bold text-green-700 mt-4">
                        ₹{crop.price}{" "}
                        <span className="text-sm text-gray-500 font-normal">
                          / Kg
                        </span>
                      </p>

                      <p className="text-sm text-gray-500 mt-2">
                        {T("available")}: {crop.quantity} Kg
                      </p>

                      <button
                        onClick={() => buyCrop(crop)}
                        disabled={Number(crop.quantity) <= 0}
                        className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <ShoppingCart size={18} />
                        {T("buyDirectly")}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <footer className="bg-green-900 text-green-100 py-6 mt-8">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center text-sm">
              © {new Date().getFullYear()} FarmConnect AI.{" "}
              {T("copyright")}
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default BuyerDashboard;
