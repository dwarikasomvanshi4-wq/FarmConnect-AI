
import { useEffect, useState } from "react";
import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    title: "🌾 Add New Crop",
    voiceTitle: "🎙️ Add Crop Using Voice",
    voiceDescription:
      "Speak your crop details or description. FarmConnect AI will read the recognized words aloud and ask you to confirm.",
    selectVoiceLanguage: "Select Voice Language",
    listening: "🎙️ Listening...",
    speakCrop: "🎤 Speak Crop Details",
    speakDescription: "🎤 Speak Description",
    listeningDescription: "🎙️ Listening to Description...",
    speaking: "🔊 FarmConnect AI is speaking...",
    recognizedDescription: "Recognized Description:",
    recognizedCrop: "Recognized Crop Details:",
    recognizedPlaceholder: "Recognized speech will appear here...",
    editRecognized: "Listen carefully. You can edit the recognized words before confirming.",
    answerVoice: "🎤 Answer Yes or No by Voice",
    yesCorrect: "✓ Yes, Correct",
    noTryAgain: "✕ No, Try Again",
    example: 'Example: "Tomato 100 kg at 20 rupees per kg"',
    farmLocation: "📍 Farm Location",
    locationDescription:
      "Share your location so nearby buyers can discover your crops. This is optional.",
    gettingLocation: "Getting Location...",
    useLocation: "📍 Use My Current Location",
    coordinates: "Coordinates captured:",
    cropName: "Crop Name",
    category: "Select Category",
    vegetables: "Vegetables",
    fruits: "Fruits",
    grains: "Grains",
    pulses: "Pulses",
    spices: "Spices",
    quantity: "Quantity (Kg)",
    price: "Price per Kg (₹)",
    cropDescription: "📝 Crop Description",
    descriptionHelp:
      "Type your description or speak it in English, Hindi or Kannada.",
    descriptionPlaceholder:
      "Example: Fresh organic tomatoes grown naturally without harmful chemicals.",
    uploadImage: "Upload Crop Image",
    selectedImage: "Selected image:",
    saveCrop: "🌾 Save Crop",
    audioUnsupported:
      "Audio reading is not supported in this browser. Please use the confirmation buttons.",
    listenConfirmation:
      "Please listen to the recognized speech and confirmation question.",
    locationUnsupported:
      "Location is not supported by this browser. You can still list your crop.",
    gettingLocationMessage: "Getting your location...",
    locationSuccess: "Location captured successfully!",
    locationDenied:
      "Location permission denied. You can still list your crop.",
    locationFailed:
      "Unable to get location. You can still list your crop.",
    voiceUnsupported:
      "Voice recognition is not supported. Please use Google Chrome.",
    listeningDescriptionMessage: "Listening. Speak your crop description.",
    listeningCropMessage:
      "Listening. Speak your crop name, quantity and price.",
    noSpeech: "No speech detected. Please try again.",
    speechRecognized:
      "Speech recognized. Please listen to the confirmation.",
    microphoneDenied:
      "Microphone access was denied. Allow microphone access in your browser settings.",
    recognitionFailed:
      "Could not recognize your speech. Please try again.",
    recognitionStartFailed:
      "Could not start voice recognition. Please try again.",
    speakSomething: "Please speak something before confirming.",
    descriptionConfirmed:
      "Description confirmed and added to the description field.",
    cropConfirmed:
      "Crop details confirmed. Review the fields and fill in any missing information.",
    speakAgain: "Please speak again.",
    voiceConfirmationUnsupported:
      "Voice recognition is not supported. Please use the Yes or No buttons.",
    listeningYesNo: "Listening for your Yes or No answer...",
    saidYes: "You said yes. Confirming your information...",
    saidNo: "You said no. Please try again.",
    heardAnswer: 'I heard "{answer}". Please say Yes or No, or use the buttons.',
    sayYesNo: "Please say yes or no.",
    sayYesNoHindi: "कृपया हाँ या नहीं बोलें।",
    sayYesNoKannada: "ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ.",
    microphoneDeniedShort: "Microphone access was denied.",
    couldNotHear: "Could not hear your answer. Please try again.",
    microphoneStartFailed:
      "Could not start the microphone. Please try again.",
    fillRequired:
      "Please fill in crop name, category, quantity and price.",
    loginRequired: "Please log in before adding a crop.",
    cropAdded: "🌾 Crop Added Successfully",
    addCropFailed: "Failed to Add Crop",
    question:
      "Is this correct? Say yes to confirm or no to try again.",
    confirmed: "Your information has been confirmed.",
    retry: "Okay. Please speak again.",
    yesWords: ["yes", "yeah", "correct", "right", "confirm"],
    noWords: ["no", "wrong", "incorrect", "again", "retry"],
  },

  hi: {
    title: "🌾 नई फसल जोड़ें",
    voiceTitle: "🎙️ आवाज़ से फसल जोड़ें",
    voiceDescription:
      "अपनी फसल की जानकारी या विवरण बोलें। FarmConnect AI पहचाने गए शब्दों को पढ़कर आपकी पुष्टि मांगेगा।",
    selectVoiceLanguage: "आवाज़ की भाषा चुनें",
    listening: "🎙️ सुन रहा है...",
    speakCrop: "🎤 फसल की जानकारी बोलें",
    speakDescription: "🎤 विवरण बोलें",
    listeningDescription: "🎙️ विवरण सुन रहा है...",
    speaking: "🔊 FarmConnect AI बोल रहा है...",
    recognizedDescription: "पहचाना गया विवरण:",
    recognizedCrop: "पहचानी गई फसल की जानकारी:",
    recognizedPlaceholder: "पहचाने गए शब्द यहाँ दिखाई देंगे...",
    editRecognized: "ध्यान से सुनें। पुष्टि करने से पहले पहचाने गए शब्दों को बदल सकते हैं।",
    answerVoice: "🎤 आवाज़ से हाँ या नहीं बोलें",
    yesCorrect: "✓ हाँ, सही है",
    noTryAgain: "✕ नहीं, दोबारा प्रयास करें",
    example: 'उदाहरण: "टमाटर 100 किलो, 20 रुपये प्रति किलो"',
    farmLocation: "📍 खेत का स्थान",
    locationDescription:
      "अपना स्थान साझा करें ताकि आस-पास के खरीदार आपकी फसल देख सकें। यह वैकल्पिक है।",
    gettingLocation: "स्थान प्राप्त हो रहा है...",
    useLocation: "📍 मेरा वर्तमान स्थान उपयोग करें",
    coordinates: "प्राप्त निर्देशांक:",
    cropName: "फसल का नाम",
    category: "श्रेणी चुनें",
    vegetables: "सब्जियाँ",
    fruits: "फल",
    grains: "अनाज",
    pulses: "दालें",
    spices: "मसाले",
    quantity: "मात्रा (किलो)",
    price: "प्रति किलो कीमत (₹)",
    cropDescription: "📝 फसल का विवरण",
    descriptionHelp:
      "अपना विवरण लिखें या हिंदी, अंग्रेज़ी अथवा कन्नड़ में बोलें।",
    descriptionPlaceholder:
      "उदाहरण: बिना हानिकारक रसायनों के प्राकृतिक तरीके से उगाए गए ताज़े जैविक टमाटर।",
    uploadImage: "फसल की तस्वीर अपलोड करें",
    selectedImage: "चुनी गई तस्वीर:",
    saveCrop: "🌾 फसल सेव करें",
    audioUnsupported:
      "इस ब्राउज़र में आवाज़ पढ़ने की सुविधा उपलब्ध नहीं है। कृपया पुष्टि बटन का उपयोग करें।",
    listenConfirmation: "पहचानी गई आवाज़ और पुष्टि वाले प्रश्न को सुनें।",
    locationUnsupported:
      "इस ब्राउज़र में स्थान की सुविधा उपलब्ध नहीं है। आप फिर भी फसल जोड़ सकते हैं।",
    gettingLocationMessage: "आपका स्थान प्राप्त हो रहा है...",
    locationSuccess: "स्थान सफलतापूर्वक प्राप्त हुआ!",
    locationDenied:
      "स्थान की अनुमति नहीं मिली। आप फिर भी फसल जोड़ सकते हैं।",
    locationFailed:
      "स्थान प्राप्त नहीं हो सका। आप फिर भी फसल जोड़ सकते हैं।",
    voiceUnsupported:
      "आवाज़ पहचानने की सुविधा उपलब्ध नहीं है। कृपया Google Chrome का उपयोग करें।",
    listeningDescriptionMessage: "सुन रहा है। अपनी फसल का विवरण बोलें।",
    listeningCropMessage: "सुन रहा है। फसल का नाम, मात्रा और कीमत बोलें।",
    noSpeech: "कोई आवाज़ नहीं मिली। कृपया दोबारा प्रयास करें।",
    speechRecognized: "आवाज़ पहचान ली गई है। कृपया पुष्टि सुनें।",
    microphoneDenied:
      "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में माइक्रोफ़ोन की अनुमति दें।",
    recognitionFailed: "आपकी आवाज़ समझ नहीं आई। कृपया दोबारा प्रयास करें।",
    recognitionStartFailed:
      "आवाज़ पहचान शुरू नहीं हो सकी। कृपया दोबारा प्रयास करें।",
    speakSomething: "पुष्टि करने से पहले कृपया कुछ बोलें।",
    descriptionConfirmed:
      "विवरण की पुष्टि हो गई है और उसे विवरण वाले बॉक्स में जोड़ दिया गया है।",
    cropConfirmed:
      "फसल की जानकारी की पुष्टि हो गई है। जानकारी देखें और खाली फ़ील्ड भरें।",
    speakAgain: "कृपया दोबारा बोलें।",
    voiceConfirmationUnsupported:
      "आवाज़ पहचान उपलब्ध नहीं है। कृपया हाँ या नहीं वाले बटन का उपयोग करें।",
    listeningYesNo: "आपका हाँ या नहीं वाला जवाब सुन रहा है...",
    saidYes: "आपने हाँ कहा। आपकी जानकारी की पुष्टि हो रही है...",
    saidNo: "आपने नहीं कहा। कृपया दोबारा प्रयास करें।",
    heardAnswer: 'मैंने "{answer}" सुना। कृपया हाँ या नहीं बोलें या बटन का उपयोग करें।',
    sayYesNo: "कृपया हाँ या नहीं बोलें।",
    sayYesNoHindi: "कृपया हाँ या नहीं बोलें।",
    sayYesNoKannada: "ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ.",
    microphoneDeniedShort: "माइक्रोफ़ोन की अनुमति नहीं मिली।",
    couldNotHear: "आपका जवाब सुनाई नहीं दिया। कृपया दोबारा प्रयास करें।",
    microphoneStartFailed:
      "माइक्रोफ़ोन शुरू नहीं हो सका। कृपया दोबारा प्रयास करें।",
    fillRequired:
      "कृपया फसल का नाम, श्रेणी, मात्रा और कीमत भरें।",
    loginRequired: "फसल जोड़ने से पहले कृपया लॉगिन करें।",
    cropAdded: "🌾 फसल सफलतापूर्वक जोड़ दी गई",
    addCropFailed: "फसल जोड़ने में समस्या हुई",
    question: "क्या यह सही है? पुष्टि करने के लिए हाँ बोलें या दोबारा बोलने के लिए नहीं बोलें।",
    confirmed: "आपकी जानकारी की पुष्टि हो गई है।",
    retry: "ठीक है। कृपया दोबारा बोलें।",
    yesWords: ["हाँ", "हां", "सही", "जी", "ठीक"],
    noWords: ["नहीं", "गलत", "दोबारा"],
  },

  kn: {
    title: "🌾 ಹೊಸ ಬೆಳೆ ಸೇರಿಸಿ",
    voiceTitle: "🎙️ ಧ್ವನಿಯ ಮೂಲಕ ಬೆಳೆ ಸೇರಿಸಿ",
    voiceDescription:
      "ನಿಮ್ಮ ಬೆಳೆಯ ವಿವರಗಳನ್ನು ಅಥವಾ ವಿವರಣೆಯನ್ನು ಮಾತನಾಡಿ. FarmConnect AI ಗುರುತಿಸಿದ ಪದಗಳನ್ನು ಓದಿ ನಿಮ್ಮ ದೃಢೀಕರಣವನ್ನು ಕೇಳುತ್ತದೆ.",
    selectVoiceLanguage: "ಧ್ವನಿಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    listening: "🎙️ ಆಲಿಸುತ್ತಿದೆ...",
    speakCrop: "🎤 ಬೆಳೆಯ ವಿವರಗಳನ್ನು ಮಾತನಾಡಿ",
    speakDescription: "🎤 ವಿವರಣೆಯನ್ನು ಮಾತನಾಡಿ",
    listeningDescription: "🎙️ ವಿವರಣೆಯನ್ನು ಆಲಿಸುತ್ತಿದೆ...",
    speaking: "🔊 FarmConnect AI ಮಾತನಾಡುತ್ತಿದೆ...",
    recognizedDescription: "ಗುರುತಿಸಿದ ವಿವರಣೆ:",
    recognizedCrop: "ಗುರುತಿಸಿದ ಬೆಳೆ ವಿವರಗಳು:",
    recognizedPlaceholder: "ಗುರುತಿಸಿದ ಮಾತುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ...",
    editRecognized: "ಎಚ್ಚರಿಕೆಯಿಂದ ಆಲಿಸಿ. ದೃಢೀಕರಿಸುವ ಮೊದಲು ಗುರುತಿಸಿದ ಪದಗಳನ್ನು ಬದಲಾಯಿಸಬಹುದು.",
    answerVoice: "🎤 ಧ್ವನಿಯ ಮೂಲಕ ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಉತ್ತರಿಸಿ",
    yesCorrect: "✓ ಹೌದು, ಸರಿ",
    noTryAgain: "✕ ಇಲ್ಲ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    example: 'ಉದಾಹರಣೆ: "ಟೊಮೆಟೊ 100 ಕೆಜಿ, ಪ್ರತಿ ಕೆಜಿಗೆ 20 ರೂಪಾಯಿ"',
    farmLocation: "📍 ಜಮೀನಿನ ಸ್ಥಳ",
    locationDescription:
      "ಹತ್ತಿರದ ಖರೀದಿದಾರರು ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಲು ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ಇದು ಐಚ್ಛಿಕವಾಗಿದೆ.",
    gettingLocation: "ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
    useLocation: "📍 ನನ್ನ ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ",
    coordinates: "ಪಡೆದ ನಿರ್ದೇಶಾಂಕಗಳು:",
    cropName: "ಬೆಳೆಯ ಹೆಸರು",
    category: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    vegetables: "ತರಕಾರಿಗಳು",
    fruits: "ಹಣ್ಣುಗಳು",
    grains: "ಧಾನ್ಯಗಳು",
    pulses: "ಬೇಳೆಕಾಳುಗಳು",
    spices: "ಮಸಾಲೆಗಳು",
    quantity: "ಪ್ರಮಾಣ (ಕೆಜಿ)",
    price: "ಪ್ರತಿ ಕೆಜಿಯ ಬೆಲೆ (₹)",
    cropDescription: "📝 ಬೆಳೆಯ ವಿವರಣೆ",
    descriptionHelp:
      "ನಿಮ್ಮ ವಿವರಣೆಯನ್ನು ಬರೆಯಿರಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ.",
    descriptionPlaceholder:
      "ಉದಾಹರಣೆ: ಹಾನಿಕಾರಕ ರಾಸಾಯನಿಕಗಳಿಲ್ಲದೆ ನೈಸರ್ಗಿಕವಾಗಿ ಬೆಳೆದ ತಾಜಾ ಸಾವಯವ ಟೊಮೆಟೊಗಳು.",
    uploadImage: "ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    selectedImage: "ಆಯ್ಕೆ ಮಾಡಿದ ಚಿತ್ರ:",
    saveCrop: "🌾 ಬೆಳೆಯನ್ನು ಉಳಿಸಿ",
    audioUnsupported:
      "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ದೃಢೀಕರಣ ಬಟನ್‌ಗಳನ್ನು ಬಳಸಿ.",
    listenConfirmation: "ಗುರುತಿಸಿದ ಮಾತುಗಳು ಮತ್ತು ದೃಢೀಕರಣ ಪ್ರಶ್ನೆಯನ್ನು ಆಲಿಸಿ.",
    locationUnsupported:
      "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ. ಆದರೂ ನೀವು ಬೆಳೆಯನ್ನು ಸೇರಿಸಬಹುದು.",
    gettingLocationMessage: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
    locationSuccess: "ಸ್ಥಳವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪಡೆಯಲಾಗಿದೆ!",
    locationDenied:
      "ಸ್ಥಳದ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ಆದರೂ ನೀವು ಬೆಳೆಯನ್ನು ಸೇರಿಸಬಹುದು.",
    locationFailed:
      "ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಆದರೂ ನೀವು ಬೆಳೆಯನ್ನು ಸೇರಿಸಬಹುದು.",
    voiceUnsupported:
      "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು Google Chrome ಬಳಸಿ.",
    listeningDescriptionMessage: "ಆಲಿಸುತ್ತಿದೆ. ನಿಮ್ಮ ಬೆಳೆಯ ವಿವರಣೆಯನ್ನು ಮಾತನಾಡಿ.",
    listeningCropMessage: "ಆಲಿಸುತ್ತಿದೆ. ಬೆಳೆಯ ಹೆಸರು, ಪ್ರಮಾಣ ಮತ್ತು ಬೆಲೆಯನ್ನು ಮಾತನಾಡಿ.",
    noSpeech: "ಯಾವುದೇ ಮಾತು ಪತ್ತೆಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    speechRecognized: "ಮಾತುಗಳನ್ನು ಗುರುತಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ದೃಢೀಕರಣವನ್ನು ಆಲಿಸಿ.",
    microphoneDenied:
      "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ.",
    recognitionFailed: "ನಿಮ್ಮ ಮಾತುಗಳನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    recognitionStartFailed:
      "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    speakSomething: "ದೃಢೀಕರಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಏನಾದರೂ ಮಾತನಾಡಿ.",
    descriptionConfirmed:
      "ವಿವರಣೆಯನ್ನು ದೃಢೀಕರಿಸಿ ವಿವರಣೆ ಕ್ಷೇತ್ರಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ.",
    cropConfirmed:
      "ಬೆಳೆಯ ವಿವರಗಳನ್ನು ದೃಢೀಕರಿಸಲಾಗಿದೆ. ಕ್ಷೇತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಖಾಲಿ ಇರುವ ಮಾಹಿತಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
    speakAgain: "ದಯವಿಟ್ಟು ಮತ್ತೆ ಮಾತನಾಡಿ.",
    voiceConfirmationUnsupported:
      "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಬಟನ್‌ಗಳನ್ನು ಬಳಸಿ.",
    listeningYesNo: "ನಿಮ್ಮ ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂಬ ಉತ್ತರವನ್ನು ಆಲಿಸುತ್ತಿದೆ...",
    saidYes: "ನೀವು ಹೌದು ಎಂದು ಹೇಳಿದ್ದೀರಿ. ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ದೃಢೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
    saidNo: "ನೀವು ಇಲ್ಲ ಎಂದು ಹೇಳಿದ್ದೀರಿ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    heardAnswer: 'ನಾನು "{answer}" ಎಂದು ಕೇಳಿದೆ. ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ ಅಥವಾ ಬಟನ್ ಬಳಸಿ.',
    sayYesNo: "ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ.",
    sayYesNoHindi: "कृपया हाँ या नहीं बोलें।",
    sayYesNoKannada: "ದಯವಿಟ್ಟು ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ.",
    microphoneDeniedShort: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ.",
    couldNotHear: "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೇಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    microphoneStartFailed:
      "ಮೈಕ್ರೊಫೋನ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    fillRequired:
      "ದಯವಿಟ್ಟು ಬೆಳೆಯ ಹೆಸರು, ವರ್ಗ, ಪ್ರಮಾಣ ಮತ್ತು ಬೆಲೆಯನ್ನು ನಮೂದಿಸಿ.",
    loginRequired: "ಬೆಳೆ ಸೇರಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ.",
    cropAdded: "🌾 ಬೆಳೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ",
    addCropFailed: "ಬೆಳೆ ಸೇರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
    question:
      "ಇದು ಸರಿಯಾಗಿದೆಯೇ? ದೃಢೀಕರಿಸಲು ಹೌದು ಎಂದು ಹೇಳಿ ಅಥವಾ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಇಲ್ಲ ಎಂದು ಹೇಳಿ.",
    confirmed: "ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿದೆ.",
    retry: "ಸರಿ. ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಮಾತನಾಡಿ.",
    yesWords: ["ಹೌದು", "ಸರಿ", "ಹೌದು ಸರಿ"],
    noWords: ["ಇಲ್ಲ", "ತಪ್ಪು", "ಮತ್ತೆ"],
  },
};

const voiceLanguages = {
  en: "en-IN",
  hi: "hi-IN",
  kn: "kn-IN",
};

function AddCrop() {
  const { language: appLanguage } = useLanguage();

  const currentLanguage = translations[appLanguage] ? appLanguage : "en";
  const ui = translations[currentLanguage];

  const [cropName, setCropName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [locationMessage, setLocationMessage] = useState("");
  const [gettingLocation, setGettingLocation] = useState(false);

  const [language, setLanguage] = useState(
    voiceLanguages[currentLanguage] || "en-IN"
  );

  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [voiceMode, setVoiceMode] = useState("crop");
  const [pendingTranscript, setPendingTranscript] = useState("");
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setLanguage(voiceLanguages[currentLanguage] || "en-IN");
  }, [currentLanguage]);

  const languagePrompts = {
    "en-IN": {
      question: translations.en.question,
      yes: translations.en.yesWords,
      no: translations.en.noWords,
      confirmed: translations.en.confirmed,
      retry: translations.en.retry,
    },
    "hi-IN": {
      question: translations.hi.question,
      yes: translations.hi.yesWords,
      no: translations.hi.noWords,
      confirmed: translations.hi.confirmed,
      retry: translations.hi.retry,
    },
    "kn-IN": {
      question: translations.kn.question,
      yes: translations.kn.yesWords,
      no: translations.kn.noWords,
      confirmed: translations.kn.confirmed,
      retry: translations.kn.retry,
    },
  };

  const speakText = (text, onFinished) => {
    if (!("speechSynthesis" in window)) {
      setVoiceMessage(ui.audioUnsupported);
      if (onFinished) onFinished();
      return;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setSpeaking(true);

    utterance.onend = () => {
      setSpeaking(false);
      if (onFinished) onFinished();
    };

    utterance.onerror = () => {
      setSpeaking(false);
      if (onFinished) onFinished();
    };

    window.speechSynthesis.speak(utterance);
  };

  const speakConfirmation = (recognizedText) => {
    const prompt = languagePrompts[language] || languagePrompts["en-IN"];

    setVoiceMessage(ui.listenConfirmation);
    speakText(`${recognizedText}. ${prompt.question}`);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(ui.locationUnsupported);
      return;
    }

    setGettingLocation(true);
    setLocationMessage(ui.gettingLocationMessage);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLocationMessage(ui.locationSuccess);
        setGettingLocation(false);
      },
      (error) => {
        setLatitude(null);
        setLongitude(null);

        setLocationMessage(
          error.code === 1 ? ui.locationDenied : ui.locationFailed
        );

        setGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const startVoiceEntry = (mode = "crop") => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage(ui.voiceUnsupported);
      return;
    }

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    const recognition = new SpeechRecognition();
    let recognizedText = "";

    setVoiceMode(mode);
    setPendingTranscript("");

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setVoiceMessage(
        mode === "description"
          ? ui.listeningDescriptionMessage
          : ui.listeningCropMessage
      );
    };

    recognition.onresult = (event) => {
      recognizedText = event.results[0][0].transcript.trim();

      if (!recognizedText) {
        setVoiceMessage(ui.noSpeech);
        return;
      }

      setPendingTranscript(recognizedText);
      setVoiceMessage(ui.speechRecognized);
    };

    recognition.onerror = (event) => {
      setVoiceMessage(
        event.error === "not-allowed"
          ? ui.microphoneDenied
          : event.error === "no-speech"
          ? ui.noSpeech
          : ui.recognitionFailed
      );

      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);

      if (recognizedText) {
        setTimeout(() => {
          speakConfirmation(recognizedText);
        }, 350);
      }
    };

    try {
      recognition.start();
    } catch (error) {
      setListening(false);
      setVoiceMessage(ui.recognitionStartFailed);
    }
  };

  const getCropCategory = (name) => {
    const cropCategoryMap = {
      tomato: "Vegetables",
      potato: "Vegetables",
      onion: "Vegetables",
      carrot: "Vegetables",
      cabbage: "Vegetables",
      cauliflower: "Vegetables",
      chilli: "Vegetables",
      chili: "Vegetables",
      brinjal: "Vegetables",
      spinach: "Vegetables",
      cucumber: "Vegetables",
      mango: "Fruits",
      apple: "Fruits",
      banana: "Fruits",
      orange: "Fruits",
      grapes: "Fruits",
      papaya: "Fruits",
      rice: "Grains",
      wheat: "Grains",
      maize: "Grains",
      corn: "Grains",
      ragi: "Grains",
      gram: "Pulses",
      lentils: "Pulses",
      beans: "Pulses",
      turmeric: "Spices",
      pepper: "Spices",
      cardamom: "Spices",
    };

    return cropCategoryMap[name.toLowerCase()] || "";
  };

  const confirmVoiceInput = () => {
    const confirmedText = pendingTranscript.trim();

    if (!confirmedText) {
      setVoiceMessage(ui.speakSomething);
      return;
    }

    if (voiceMode === "description") {
      setDescription(confirmedText);
      setVoiceMessage(ui.descriptionConfirmed);
    } else {
      const numbers = confirmedText.match(/\d+(?:\.\d+)?/g) || [];

      const cleanedName = confirmedText
        .toLowerCase()
        .replace(/^(add|list|sell|create|crop|please)\s+/i, "")
        .replace(/\b\d+(?:\.\d+)?\b/g, " ")
        .replace(
          /\b(kg|kgs|kilogram|kilograms|kilo|kilos|rupees|rupee|rs|inr|per|each|price|at|quantity|of|for|the)\b/gi,
          " "
        )
        .replace(/\s+/g, " ")
        .trim();

      const cropNameDetected = cleanedName.split(" ")[0] || "";

      if (cropNameDetected) {
        const formattedName =
          cropNameDetected.charAt(0).toUpperCase() +
          cropNameDetected.slice(1);

        setCropName(formattedName);

        const detectedCategory = getCropCategory(cropNameDetected);

        if (detectedCategory) {
          setCategory(detectedCategory);
        }
      }

      if (numbers.length >= 1) setQuantity(numbers[0]);
      if (numbers.length >= 2) setPrice(numbers[1]);

      setVoiceMessage(ui.cropConfirmed);
    }

    setPendingTranscript("");

    const prompt = languagePrompts[language] || languagePrompts["en-IN"];
    speakText(prompt.confirmed);
  };

  const rejectVoiceInput = () => {
    setPendingTranscript("");

    const prompt = languagePrompts[language] || languagePrompts["en-IN"];

    setVoiceMessage(ui.speakAgain);
    speakText(prompt.retry);
  };

  const startVoiceConfirmation = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage(ui.voiceConfirmationUnsupported);
      return;
    }

    const recognition = new SpeechRecognition();
    let afterRecognition = null;

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setVoiceMessage(ui.listeningYesNo);
    };

    recognition.onresult = (event) => {
      const answer = event.results[0][0].transcript
        .trim()
        .toLowerCase();

      const prompt = languagePrompts[language] || languagePrompts["en-IN"];

      const isYes = prompt.yes.some((word) => answer.includes(word));
      const isNo = prompt.no.some((word) => answer.includes(word));

      if (isYes) {
        setVoiceMessage(ui.saidYes);
        afterRecognition = () => confirmVoiceInput();
      } else if (isNo) {
        setVoiceMessage(ui.saidNo);
        afterRecognition = () => rejectVoiceInput();
      } else {
        setVoiceMessage(ui.heardAnswer.replace("{answer}", answer));

        afterRecognition = () => {
          const message =
            language === "hi-IN"
              ? ui.sayYesNoHindi
              : language === "kn-IN"
              ? ui.sayYesNoKannada
              : ui.sayYesNo;

          speakText(message);
        };
      }
    };

    recognition.onerror = (event) => {
      setVoiceMessage(
        event.error === "not-allowed"
          ? ui.microphoneDeniedShort
          : ui.couldNotHear
      );

      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);

      if (afterRecognition) {
        setTimeout(() => {
          afterRecognition();
        }, 350);
      }
    };

    try {
      recognition.start();
    } catch (error) {
      setListening(false);
      setVoiceMessage(ui.microphoneStartFailed);
    }
  };

  const saveCrop = async () => {
    if (!cropName.trim() || !category || !quantity || !price) {
      alert(ui.fillRequired);
      return;
    }

    const farmerEmail =
      sessionStorage.getItem("userEmail") ||
      sessionStorage.getItem("email");

    if (!farmerEmail) {
      alert(ui.loginRequired);
      return;
    }

    try {
      let imagePath = "";

      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        const uploadRes = await api.post("/upload-image", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        imagePath = uploadRes.data.file_path;
      }

      await api.post("/add-crop", {
        farmer_email: farmerEmail,
        crop_name: cropName,
        category,
        quantity,
        price,
        description,
        image: imagePath,
        latitude,
        longitude,
      });

      alert(ui.cropAdded);

      setCropName("");
      setCategory("");
      setQuantity("");
      setPrice("");
      setDescription("");
      setImage(null);
      setPendingTranscript("");
      setVoiceMessage("");
      setLatitude(null);
      setLongitude(null);
      setLocationMessage("");

      const imageInput = document.getElementById("imageInput");
      if (imageInput) imageInput.value = "";
    } catch (err) {
      console.error("Failed to add crop:", err);
      alert(ui.addCropFailed);
    }
  };

  const inputClass =
    "w-full border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-green-500 outline-none";

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-50 flex justify-center items-center p-4 sm:p-8">
      <div className="bg-white shadow-2xl rounded-3xl p-5 sm:p-10 w-full max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-green-700 mb-6 text-center">
          {ui.title}
        </h1>

        <div className="mb-8 rounded-2xl border border-green-200 bg-green-50 p-5">
          <h2 className="text-xl font-bold text-green-800 mb-2">
            {ui.voiceTitle}
          </h2>

          <p className="text-sm text-gray-600 mb-4">
            {ui.voiceDescription}
          </p>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {ui.selectVoiceLanguage}
          </label>

          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className={`${inputClass} mb-4 bg-white`}
          >
            <option value="en-IN">English</option>
            <option value="hi-IN">हिन्दी</option>
            <option value="kn-IN">ಕನ್ನಡ</option>
          </select>

          <button
            type="button"
            onClick={() => startVoiceEntry("crop")}
            disabled={listening || speaking}
            className="w-full text-white py-4 rounded-xl font-semibold bg-green-700 hover:bg-green-800 disabled:opacity-60"
          >
            {listening && voiceMode === "crop"
              ? ui.listening
              : ui.speakCrop}
          </button>

          {voiceMessage && (
            <p className="mt-4 text-sm text-green-900" role="status">
              {voiceMessage}
            </p>
          )}

          {speaking && (
            <p className="mt-2 text-sm text-blue-700">
              {ui.speaking}
            </p>
          )}

          {pendingTranscript && (
            <div className="mt-4 rounded-xl border border-green-200 bg-white p-4">
              <h3 className="font-bold text-gray-800 mb-2">
                {voiceMode === "description"
                  ? ui.recognizedDescription
                  : ui.recognizedCrop}
              </h3>

              <textarea
                rows="3"
                value={pendingTranscript}
                onChange={(event) =>
                  setPendingTranscript(event.target.value)
                }
                className={inputClass}
                placeholder={ui.recognizedPlaceholder}
              />

              <p className="text-xs text-gray-500 mt-2">
                {ui.editRecognized}
              </p>

              <button
                type="button"
                onClick={startVoiceConfirmation}
                disabled={listening || speaking}
                className="w-full mt-3 rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {ui.answerVoice}
              </button>

              <div className="flex flex-col sm:flex-row gap-3 mt-3">
                <button
                  type="button"
                  onClick={confirmVoiceInput}
                  disabled={listening || speaking}
                  className="flex-1 rounded-xl bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
                >
                  {ui.yesCorrect}
                </button>

                <button
                  type="button"
                  onClick={rejectVoiceInput}
                  disabled={listening || speaking}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {ui.noTryAgain}
                </button>
              </div>
            </div>
          )}

          <p className="mt-3 text-xs text-gray-500">
            {ui.example}
          </p>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <h2 className="mb-2 text-lg font-semibold text-green-800">
              {ui.farmLocation}
            </h2>

            <p className="mb-3 text-sm text-gray-600">
              {ui.locationDescription}
            </p>

            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={gettingLocation}
              className="rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
            >
              {gettingLocation
                ? ui.gettingLocation
                : ui.useLocation}
            </button>

            {locationMessage && (
              <p className="mt-3 text-sm text-green-900" role="status">
                {locationMessage}
              </p>
            )}

            {latitude !== null && longitude !== null && (
              <p className="mt-2 text-xs text-gray-600">
                {ui.coordinates} {latitude.toFixed(5)},{" "}
                {longitude.toFixed(5)}
              </p>
            )}
          </div>

          <input
            type="text"
            placeholder={ui.cropName}
            value={cropName}
            onChange={(event) => setCropName(event.target.value)}
            className={inputClass}
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={`${inputClass} bg-white`}
          >
            <option value="">{ui.category}</option>
            <option value="Vegetables">{ui.vegetables}</option>
            <option value="Fruits">{ui.fruits}</option>
            <option value="Grains">{ui.grains}</option>
            <option value="Pulses">{ui.pulses}</option>
            <option value="Spices">{ui.spices}</option>
          </select>

          <input
            type="number"
            placeholder={ui.quantity}
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            className={inputClass}
          />

          <input
            type="number"
            placeholder={ui.price}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className={inputClass}
          />

          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <label className="block text-lg font-semibold text-green-800 mb-3">
              {ui.cropDescription}
            </label>

            <p className="text-sm text-gray-600 mb-3">
              {ui.descriptionHelp}
            </p>

            <button
              type="button"
              onClick={() => startVoiceEntry("description")}
              disabled={listening || speaking}
              className="w-full mb-3 rounded-xl py-3 font-semibold text-white bg-green-700 hover:bg-green-800 disabled:opacity-60"
            >
              {listening && voiceMode === "description"
                ? ui.listeningDescription
                : ui.speakDescription}
            </button>

            <textarea
              rows="4"
              placeholder={ui.descriptionPlaceholder}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {ui.uploadImage}
            </label>

            <input
              id="imageInput"
              type="file"
              accept="image/*"
              onChange={(event) =>
                setImage(event.target.files[0] || null)
              }
              className="w-full border border-gray-300 p-3 rounded-xl"
            />

            {image && (
              <p className="mt-2 text-sm text-green-700">
                {ui.selectedImage} {image.name}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={saveCrop}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold transition"
          >
            {ui.saveCrop}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCrop;
