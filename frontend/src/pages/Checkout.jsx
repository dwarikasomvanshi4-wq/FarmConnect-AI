
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Package,
  ShoppingCart,
  Banknote,
  CheckCircle,
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    checkout: "Checkout",
    reviewOrder: "Review your order and delivery details",
    unavailable: "Checkout unavailable",
    unavailableMessage: "Please return to the marketplace and select a crop first.",
    backMarketplace: "Back to marketplace",
    deliveryAddress: "Delivery Address",
    fullName: "Full Name",
    phone: "Phone Number",
    house: "House / Flat Number",
    street: "Street / Area",
    city: "City",
    state: "State",
    pincode: "PIN Code",
    instructions: "Delivery Instructions",
    optional: "Optional",
    enterName: "Enter your full name",
    enterPhone: "10-digit mobile number",
    enterHouse: "House or flat number",
    enterStreet: "Street, locality, or area",
    enterCity: "City",
    enterState: "State",
    enterPincode: "6-digit PIN code",
    paymentMethod: "Payment Method",
    cod: "Cash on Delivery (COD)",
    codDescription: "Pay when your order is delivered. Payment status will remain Pending until payment is collected.",
    placingOrder: "Placing order...",
    placeOrder: "Place Order",
    orderSummary: "Order Summary",
    farmer: "Farmer",
    localFarmer: "Local Farmer",
    quantity: "Quantity",
    price: "Price",
    subtotal: "Subtotal",
    delivery: "Delivery",
    arranged: "As arranged with farmer",
    total: "Total",
    payment: "Payment",
    paymentStatus: "Payment Status",
    pending: "Pending",
    success: "Order placed successfully!",
    successMessage: "Your order for",
    paymentStatusLabel: "Payment status",
    orderStatus: "Order status",
    trackOrder: "Track My Order",
    continueShopping: "Continue Shopping",
    back: "Go back",
    loginError: "Please log in again before placing your order.",
    namePhoneError: "Enter your full name and a valid 10-digit phone number.",
    addressError: "Complete the required delivery address fields.",
    priceError: "The crop price is invalid. Please contact the farmer.",
    orderError: "Could not place your order. Please check the stock and try again.",
    phoneLabel: "Phone",
    pinLabel: "PIN",
    deliveryInstructions: "Instructions",
    kg: "Kg",
    crop: "Crop",
  },

  hi: {
    checkout: "ऑर्डर की पुष्टि",
    reviewOrder: "अपने ऑर्डर और डिलीवरी की जानकारी जाँचें",
    unavailable: "चेकआउट उपलब्ध नहीं है",
    unavailableMessage: "कृपया मार्केटप्लेस पर वापस जाएँ और पहले एक फसल चुनें।",
    backMarketplace: "मार्केटप्लेस पर वापस जाएँ",
    deliveryAddress: "डिलीवरी का पता",
    fullName: "पूरा नाम",
    phone: "फ़ोन नंबर",
    house: "मकान / फ्लैट नंबर",
    street: "सड़क / क्षेत्र",
    city: "शहर",
    state: "राज्य",
    pincode: "पिन कोड",
    instructions: "डिलीवरी निर्देश",
    optional: "वैकल्पिक",
    enterName: "अपना पूरा नाम दर्ज करें",
    enterPhone: "10 अंकों का मोबाइल नंबर",
    enterHouse: "मकान या फ्लैट नंबर",
    enterStreet: "सड़क, इलाका या क्षेत्र",
    enterCity: "शहर",
    enterState: "राज्य",
    enterPincode: "6 अंकों का पिन कोड",
    paymentMethod: "भुगतान का तरीका",
    cod: "डिलीवरी पर नकद भुगतान (COD)",
    codDescription: "ऑर्डर मिलने पर भुगतान करें। भुगतान प्राप्त होने तक स्थिति लंबित रहेगी।",
    placingOrder: "ऑर्डर दिया जा रहा है...",
    placeOrder: "ऑर्डर करें",
    orderSummary: "ऑर्डर का विवरण",
    farmer: "किसान",
    localFarmer: "स्थानीय किसान",
    quantity: "मात्रा",
    price: "कीमत",
    subtotal: "उप-योग",
    delivery: "डिलीवरी",
    arranged: "किसान के साथ तय किया जाएगा",
    total: "कुल राशि",
    payment: "भुगतान",
    paymentStatus: "भुगतान की स्थिति",
    pending: "लंबित",
    success: "ऑर्डर सफलतापूर्वक दिया गया!",
    successMessage: "आपका ऑर्डर इस फसल के लिए दिया गया है:",
    paymentStatusLabel: "भुगतान की स्थिति",
    orderStatus: "ऑर्डर की स्थिति",
    trackOrder: "मेरा ऑर्डर ट्रैक करें",
    continueShopping: "खरीदारी जारी रखें",
    back: "वापस जाएँ",
    loginError: "ऑर्डर करने से पहले कृपया दोबारा लॉग इन करें।",
    namePhoneError: "अपना पूरा नाम और सही 10 अंकों का फ़ोन नंबर दर्ज करें।",
    addressError: "कृपया डिलीवरी पते की सभी आवश्यक जानकारी भरें।",
    priceError: "फसल की कीमत सही नहीं है। कृपया किसान से संपर्क करें।",
    orderError: "ऑर्डर नहीं हो सका। स्टॉक जाँचें और फिर कोशिश करें।",
    phoneLabel: "फ़ोन",
    pinLabel: "पिन",
    deliveryInstructions: "निर्देश",
    kg: "किलो",
    crop: "फसल",
  },

  kn: {
    checkout: "ಆರ್ಡರ್ ದೃಢೀಕರಣ",
    reviewOrder: "ನಿಮ್ಮ ಆರ್ಡರ್ ಮತ್ತು ವಿತರಣಾ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
    unavailable: "ಚೆಕ್‌ಔಟ್ ಲಭ್ಯವಿಲ್ಲ",
    unavailableMessage: "ದಯವಿಟ್ಟು ಮಾರುಕಟ್ಟೆಗೆ ಹಿಂತಿರುಗಿ ಮೊದಲು ಒಂದು ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    backMarketplace: "ಮಾರುಕಟ್ಟೆಗೆ ಹಿಂತಿರುಗಿ",
    deliveryAddress: "ವಿತರಣಾ ವಿಳಾಸ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    house: "ಮನೆ / ಫ್ಲಾಟ್ ಸಂಖ್ಯೆ",
    street: "ರಸ್ತೆ / ಪ್ರದೇಶ",
    city: "ನಗರ",
    state: "ರಾಜ್ಯ",
    pincode: "ಪಿನ್ ಕೋಡ್",
    instructions: "ವಿತರಣಾ ಸೂಚನೆಗಳು",
    optional: "ಐಚ್ಛಿಕ",
    enterName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    enterPhone: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    enterHouse: "ಮನೆ ಅಥವಾ ಫ್ಲಾಟ್ ಸಂಖ್ಯೆ",
    enterStreet: "ರಸ್ತೆ, ಪ್ರದೇಶ ಅಥವಾ ಸ್ಥಳ",
    enterCity: "ನಗರ",
    enterState: "ರಾಜ್ಯ",
    enterPincode: "6 ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್",
    paymentMethod: "ಪಾವತಿ ವಿಧಾನ",
    cod: "ವಿತರಣೆಯ ಸಮಯದಲ್ಲಿ ನಗದು ಪಾವತಿ (COD)",
    codDescription: "ಆರ್ಡರ್ ತಲುಪಿದಾಗ ಪಾವತಿಸಿ. ಪಾವತಿ ಸ್ವೀಕರಿಸುವವರೆಗೆ ಸ್ಥಿತಿ ಬಾಕಿಯಿರುತ್ತದೆ.",
    placingOrder: "ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    placeOrder: "ಆರ್ಡರ್ ಮಾಡಿ",
    orderSummary: "ಆರ್ಡರ್ ವಿವರಗಳು",
    farmer: "ರೈತ",
    localFarmer: "ಸ್ಥಳೀಯ ರೈತ",
    quantity: "ಪ್ರಮಾಣ",
    price: "ಬೆಲೆ",
    subtotal: "ಉಪಮೊತ್ತ",
    delivery: "ವಿತರಣೆ",
    arranged: "ರೈತರೊಂದಿಗೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ",
    total: "ಒಟ್ಟು ಮೊತ್ತ",
    payment: "ಪಾವತಿ",
    paymentStatus: "ಪಾವತಿ ಸ್ಥಿತಿ",
    pending: "ಬಾಕಿ ಇದೆ",
    success: "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ!",
    successMessage: "ನಿಮ್ಮ ಈ ಬೆಳೆಯ ಆರ್ಡರ್ ಮಾಡಲಾಗಿದೆ:",
    paymentStatusLabel: "ಪಾವತಿ ಸ್ಥಿತಿ",
    orderStatus: "ಆರ್ಡರ್ ಸ್ಥಿತಿ",
    trackOrder: "ನನ್ನ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    continueShopping: "ಖರೀದಿ ಮುಂದುವರಿಸಿ",
    back: "ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
    loginError: "ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
    namePhoneError: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
    addressError: "ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ವಿತರಣಾ ವಿಳಾಸದ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
    priceError: "ಬೆಳೆ ಬೆಲೆ ಸರಿಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ರೈತರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    orderError: "ಆರ್ಡರ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ಟಾಕ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    phoneLabel: "ಫೋನ್",
    pinLabel: "ಪಿನ್",
    deliveryInstructions: "ಸೂಚನೆಗಳು",
    kg: "ಕೆ.ಜಿ.",
    crop: "ಬೆಳೆ",
  },
};

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { language: appLanguage } = useLanguage();

  const language = translations[appLanguage] ? appLanguage : "en";
  const ui = translations[language];

  const crop = location.state?.crop;
  const quantity = Number(location.state?.quantity);

  const buyerEmail =
    sessionStorage.getItem("userEmail") ||
    sessionStorage.getItem("email") ||
    "";

  const [address, setAddress] = useState({
    full_name: localStorage.getItem("name") || "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    instructions: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState(false);

  const price = Number(crop?.price);
  const total = price * quantity;

  const updateAddress = (event) => {
    const { name, value } = event.target;
    setAddress((previous) => ({ ...previous, [name]: value }));
  };

  const inputClass =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  if (!crop || !Number.isFinite(quantity) || quantity <= 0) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
          <h1 className="text-2xl font-bold text-gray-800">
            {ui.unavailable}
          </h1>

          <p className="mt-3 text-gray-600">
            {ui.unavailableMessage}
          </p>

          <button
            onClick={() => navigate("/buyer-dashboard")}
            className="mt-6 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white"
          >
            {ui.backMarketplace}
          </button>
        </div>
      </div>
    );
  }

  const placeOrder = async (event) => {
    event.preventDefault();
    setError("");

    if (!buyerEmail.trim()) {
      setError(ui.loginError);
      return;
    }

    if (
      !address.full_name.trim() ||
      !/^\d{10}$/.test(address.phone.trim())
    ) {
      setError(ui.namePhoneError);
      return;
    }

    if (
      !address.house.trim() ||
      !address.street.trim() ||
      !address.city.trim() ||
      !address.state.trim() ||
      !/^\d{6}$/.test(address.pincode.trim())
    ) {
      setError(ui.addressError);
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setError(ui.priceError);
      return;
    }

    const deliveryAddress = [
      address.full_name.trim(),
      `${ui.phoneLabel}: ${address.phone.trim()}`,
      address.house.trim(),
      address.street.trim(),
      address.city.trim(),
      address.state.trim(),
      `${ui.pinLabel}: ${address.pincode.trim()}`,
      address.instructions.trim()
        ? `${ui.deliveryInstructions}: ${address.instructions.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join(", ");

    setLoading(true);

    try {
      await api.post("/place-order", {
        buyer_email: buyerEmail.trim(),
        farmer_email: crop.farmer_email,
        crop_id: crop.id,
        crop_name: crop.crop_name,
        quantity,
        total_price: total,
        delivery_address: deliveryAddress,
        payment_method: "COD",
        payment_status: "Pending",
      });

      setPlaced(true);
    } catch (err) {
      console.error("Checkout error:", err);

      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          ui.orderError
      );
    } finally {
      setLoading(false);
    }
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow">
          <CheckCircle className="mx-auto text-green-600" size={64} />

          <h1 className="mt-4 text-3xl font-bold text-green-800">
            {ui.success}
          </h1>

          <p className="mt-3 text-gray-600">
            {ui.successMessage} {crop.crop_name}.
          </p>

          <div className="mt-6 rounded-xl bg-green-50 p-5 text-left">
            <p>
              <strong>{ui.quantity}:</strong> {quantity} {ui.kg}
            </p>

            <p className="mt-2">
              <strong>{ui.total}:</strong> ₹{total.toFixed(2)}
            </p>

            <p className="mt-2">
              <strong>{ui.payment}:</strong> {ui.cod}
            </p>

            <p className="mt-2">
              <strong>{ui.paymentStatusLabel}:</strong> {ui.pending}
            </p>

            <p className="mt-2">
              <strong>{ui.orderStatus}:</strong> {ui.pending}
            </p>
          </div>

          <button
            onClick={() => navigate("/buyer-orders")}
            className="mt-6 w-full rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            {ui.trackOrder}
          </button>

          <button
            onClick={() => navigate("/buyer-dashboard")}
            className="mt-3 w-full rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            {ui.continueShopping}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      <header className="bg-gradient-to-r from-green-800 to-green-600 px-6 py-5 text-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="rounded-lg p-2 hover:bg-white/10"
            aria-label={ui.back}
          >
            <ArrowLeft size={22} />
          </button>

          <div>
            <h1 className="text-2xl font-bold">
              {ui.checkout}
            </h1>

            <p className="text-sm text-green-100">
              {ui.reviewOrder}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 grid max-w-5xl gap-6 px-6 lg:grid-cols-3">
        <form
          onSubmit={placeOrder}
          className="space-y-6 lg:col-span-2"
        >
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <MapPin className="text-green-700" size={24} />

              <h2 className="text-xl font-bold text-gray-800">
                {ui.deliveryAddress}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-semibold">
                  {ui.fullName} *
                </label>

                <input
                  name="full_name"
                  value={address.full_name}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  placeholder={ui.enterName}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  {ui.phone} *
                </label>

                <input
                  name="phone"
                  value={address.phone}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  placeholder={ui.enterPhone}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  {ui.house} *
                </label>

                <input
                  name="house"
                  value={address.house}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  placeholder={ui.enterHouse}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-semibold">
                  {ui.street} *
                </label>

                <input
                  name="street"
                  value={address.street}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  placeholder={ui.enterStreet}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  {ui.city} *
                </label>

                <input
                  name="city"
                  value={address.city}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  placeholder={ui.enterCity}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  {ui.state} *
                </label>

                <input
                  name="state"
                  value={address.state}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  placeholder={ui.enterState}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  {ui.pincode} *
                </label>

                <input
                  name="pincode"
                  value={address.pincode}
                  onChange={updateAddress}
                  className={inputClass}
                  required
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[0-9]{6}"
                  placeholder={ui.enterPincode}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  {ui.instructions}
                </label>

                <input
                  name="instructions"
                  value={address.instructions}
                  onChange={updateAddress}
                  className={inputClass}
                  placeholder={ui.optional}
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <Banknote className="text-green-700" size={24} />

              <h2 className="text-xl font-bold text-gray-800">
                {ui.paymentMethod}
              </h2>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-green-300 bg-green-50 p-4">
              <input
                type="radio"
                checked
                readOnly
                aria-label={ui.cod}
                className="mt-1 accent-green-700"
              />

              <div>
                <p className="font-semibold text-gray-800">
                  {ui.cod}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {ui.codDescription}
                </p>
              </div>
            </div>
          </section>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-green-700 px-5 py-4 font-bold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? ui.placingOrder : ui.placeOrder}
          </button>
        </form>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <ShoppingCart className="text-green-700" size={24} />

            <h2 className="text-xl font-bold text-gray-800">
              {ui.orderSummary}
            </h2>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-green-50 p-3">
              <Package className="text-green-700" size={28} />
            </div>

            <div className="min-w-0">
              <p className="break-words font-bold text-gray-800">
                {crop.crop_name}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {ui.farmer}:{" "}
                {crop.farmer_name ||
                  crop.farmer_email ||
                  ui.localFarmer}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {ui.quantity}: {quantity} {ui.kg}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {ui.price}: ₹{price.toFixed(2)} / {ui.kg}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t pt-4">
            <div className="flex justify-between gap-3 text-gray-600">
              <span>{ui.subtotal}</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <div className="flex justify-between gap-3 text-gray-600">
              <span>{ui.delivery}</span>
              <span>{ui.arranged}</span>
            </div>

            <div className="flex justify-between gap-3 border-t pt-4 text-lg font-bold text-green-800">
              <span>{ui.total}</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
              {ui.payment}: <strong>{ui.cod}</strong>
              <br />
              {ui.paymentStatus}: <strong>{ui.pending}</strong>
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default Checkout;
