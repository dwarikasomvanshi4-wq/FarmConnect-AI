
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useLanguage } from "../i18n/LanguageContext";
import { translateText } from "../services/translationService";

const translations = {
  en: {
    brandSubtitle: "Your smart farming companion",
    back: "← Go Back",
    title: "My Profile",
    subtitle: "Manage your account information and contact details.",
    loginRequired: "Please log in to view your profile.",
    loadError: "Unable to load profile.",
    updateError: "Unable to update profile.",
    nameRequired: "Please enter your name.",
    phoneInvalid: "Please enter a valid 10-digit mobile number.",
    loading: "Loading your profile...",
    accountInfo: "Account Information",
    edit: "✏️ Edit Profile",
    fullName: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    city: "City",
    address: "Address",
    accountType: "Account Type",
    namePlaceholder: "Enter your name",
    phonePlaceholder: "Enter 10-digit mobile number",
    cityPlaceholder: "Enter your city",
    addressPlaceholder: "Enter your address",
    security: "Account Security",
    securityTitle: "Your account details",
    securityDescription:
      "Your contact information helps other users reach you about orders. Keep your login credentials private.",
    cancel: "Cancel",
    saving: "Saving...",
    save: "Save Changes",
    dashboard: "Go to Dashboard →",
    notAdded: "Not added",
    user: "User",
    profileUpdated: "Profile updated successfully!",
    footer: "FarmConnect AI · Smart farming, connected communities",
  },

  hi: {
    brandSubtitle: "आपका स्मार्ट खेती साथी",
    back: "← वापस जाएँ",
    title: "मेरी प्रोफ़ाइल",
    subtitle: "अपने खाते की जानकारी और संपर्क विवरण प्रबंधित करें।",
    loginRequired: "अपनी प्रोफ़ाइल देखने के लिए कृपया लॉग इन करें।",
    loadError: "प्रोफ़ाइल लोड नहीं हो पाई।",
    updateError: "प्रोफ़ाइल अपडेट नहीं हो पाई।",
    nameRequired: "कृपया अपना नाम दर्ज करें।",
    phoneInvalid: "कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।",
    loading: "आपकी प्रोफ़ाइल लोड हो रही है...",
    accountInfo: "खाते की जानकारी",
    edit: "✏️ प्रोफ़ाइल संपादित करें",
    fullName: "पूरा नाम",
    email: "ईमेल पता",
    phone: "मोबाइल नंबर",
    city: "शहर",
    address: "पता",
    accountType: "खाते का प्रकार",
    namePlaceholder: "अपना नाम दर्ज करें",
    phonePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
    cityPlaceholder: "अपने शहर का नाम दर्ज करें",
    addressPlaceholder: "अपना पता दर्ज करें",
    security: "खाते की सुरक्षा",
    securityTitle: "आपके खाते का विवरण",
    securityDescription:
      "आपकी संपर्क जानकारी अन्य उपयोगकर्ताओं को ऑर्डर के बारे में आपसे संपर्क करने में मदद करती है। अपने लॉगिन विवरण निजी रखें।",
    cancel: "रद्द करें",
    saving: "सेव हो रहा है...",
    save: "बदलाव सेव करें",
    dashboard: "डैशबोर्ड पर जाएँ →",
    notAdded: "जोड़ा नहीं गया",
    user: "उपयोगकर्ता",
    profileUpdated: "प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई!",
    footer: "FarmConnect AI · स्मार्ट खेती, जुड़ा हुआ समुदाय",
  },

  kn: {
    brandSubtitle: "ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ",
    back: "← ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
    title: "ನನ್ನ ಪ್ರೊಫೈಲ್",
    subtitle: "ನಿಮ್ಮ ಖಾತೆಯ ಮಾಹಿತಿ ಮತ್ತು ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ನಿರ್ವಹಿಸಿ.",
    loginRequired: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ನೋಡಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ.",
    loadError: "ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    updateError: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    nameRequired: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    phoneInvalid: "ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
    loading: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    accountInfo: "ಖಾತೆಯ ಮಾಹಿತಿ",
    edit: "✏️ ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    city: "ನಗರ",
    address: "ವಿಳಾಸ",
    accountType: "ಖಾತೆಯ ಪ್ರಕಾರ",
    namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    phonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
    cityPlaceholder: "ನಿಮ್ಮ ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    addressPlaceholder: "ನಿಮ್ಮ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
    security: "ಖಾತೆಯ ಭದ್ರತೆ",
    securityTitle: "ನಿಮ್ಮ ಖಾತೆಯ ವಿವರಗಳು",
    securityDescription:
      "ನಿಮ್ಮ ಸಂಪರ್ಕ ಮಾಹಿತಿಯು ಆರ್ಡರ್‌ಗಳ ಕುರಿತು ಇತರ ಬಳಕೆದಾರರು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ನಿಮ್ಮ ಲಾಗಿನ್ ವಿವರಗಳನ್ನು ಖಾಸಗಿಯಾಗಿ ಇರಿಸಿ.",
    cancel: "ರದ್ದುಮಾಡಿ",
    saving: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    save: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ →",
    notAdded: "ಸೇರಿಸಲಾಗಿಲ್ಲ",
    user: "ಬಳಕೆದಾರರು",
    profileUpdated: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
    footer: "FarmConnect AI · ಸ್ಮಾರ್ಟ್ ಕೃಷಿ, ಸಂಪರ್ಕಿತ ಸಮುದಾಯಗಳು",
  },
};

function Profile() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const lang = translations[language] ? language : "en";
  const t = translations[lang];

  const email = sessionStorage.getItem("userEmail") || "";
  const role = sessionStorage.getItem("userRole") || "";

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    role: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const API_URL =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

  const showTranslatedError = async (backendMessage, fallback) => {
    if (!backendMessage) {
      setError(fallback);
      return;
    }

    try {
      const translated = await translateText(
        backendMessage,
        lang,
        "auto"
      );
      setError(translated || fallback);
    } catch {
      setError(fallback);
    }
  };

  useEffect(() => {
    if (!email) {
      setError(t.loginRequired);
      setLoading(false);
      return;
    }

    fetchProfile();
  }, [email]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/profile/${encodeURIComponent(email)}`
      );

      const user = response.data;

      setProfile(user);

      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
      });
    } catch (err) {
      console.error("PROFILE ERROR:", err);
      await showTranslatedError(
        err.response?.data?.message,
        t.loadError
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));
  };

  const handleSave = async () => {
    if (saving) return;

    if (!formData.name.trim()) {
      setError(t.nameRequired);
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError(t.phoneInvalid);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await axios.put(
        `${API_URL}/profile/${encodeURIComponent(email)}`,
        {
          name: formData.name.trim(),
          phone: formData.phone,
          address: formData.address.trim(),
          city: formData.city.trim(),
        }
      );

      const updatedProfile = {
        ...profile,
        ...formData,
        name: formData.name.trim(),
        email,
      };

      setProfile(updatedProfile);

      sessionStorage.setItem("userName", updatedProfile.name);

      setEditing(false);

      if (response.data.message) {
        const translated = await translateText(
          response.data.message,
          lang,
          "auto"
        );
        setMessage(translated || t.profileUpdated);
      } else {
        setMessage(t.profileUpdated);
      }
    } catch (err) {
      console.error("PROFILE UPDATE ERROR:", err);
      await showTranslatedError(
        err.response?.data?.message,
        t.updateError
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: profile.name || "",
      phone: profile.phone || "",
      address: profile.address || "",
      city: profile.city || "",
    });

    setEditing(false);
    setError("");
    setMessage("");
  };

  const displayName = profile.name || "FarmConnect User";
  const displayRole = profile.role || role || t.user;

  const translatedRole =
    displayRole.toLowerCase() === "farmer"
      ? lang === "hi"
        ? "किसान"
        : lang === "kn"
        ? "ರೈತ"
        : "Farmer"
      : displayRole.toLowerCase() === "buyer"
      ? lang === "hi"
        ? "खरीदार"
        : lang === "kn"
        ? "ಖರೀದಿದಾರ"
        : "Buyer"
      : displayRole;

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const dashboardPath =
    displayRole.toLowerCase() === "farmer"
      ? "/farmer-dashboard"
      : "/buyer-dashboard";

  const inputClass =
    "w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const detail = (icon, label, value) => (
    <div className="profile-detail">
      <div className="profile-detail-icon">{icon}</div>
      <div className="min-w-0">
        <p className="profile-detail-label">{label}</p>
        <p className="profile-detail-value">
          {value || t.notAdded}
        </p>
      </div>
    </div>
  );

  return (
    <div className="profile-page">
      <style>{`
        .profile-page {
          min-height: 100vh;
          padding: 36px 20px 48px;
          background: linear-gradient(145deg, #f2f8f1, #f7faf7 55%, #eaf4e9);
          color: #203528;
          font-family: Inter, Arial, sans-serif;
        }

        .profile-container { max-width: 960px; margin: 0 auto; }
        .profile-topbar {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; margin-bottom: 28px; flex-wrap: wrap;
        }
        .profile-brand { display: flex; align-items: center; gap: 12px; }
        .profile-brand-icon {
          display: grid; place-items: center; width: 46px; height: 46px;
          border-radius: 14px; background: #176b42; color: white; font-size: 24px;
        }
        .profile-brand h2 { margin: 0; font-size: 19px; font-weight: 800; }
        .profile-brand p { margin: 4px 0 0; color: #718176; font-size: 12px; }
        .profile-btn {
          border: 1px solid #d8e5d9; background: white; color: #28553b;
          padding: 11px 16px; border-radius: 10px; font-weight: 700; cursor: pointer;
          transition: 0.2s ease;
        }
        .profile-btn:hover { transform: translateY(-1px); box-shadow: 0 5px 15px #173b2512; }
        .profile-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .profile-primary-btn { border-color: #176b42; background: #176b42; color: white; }
        .profile-heading { margin-bottom: 22px; }
        .profile-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 35px); letter-spacing: -1px; }
        .profile-heading p { margin: 9px 0 0; color: #708075; font-size: 14px; line-height: 1.6; }
        .profile-card {
          overflow: hidden; background: white; border: 1px solid #e0eae0;
          border-radius: 20px; box-shadow: 0 12px 36px #25462d0a; margin-bottom: 22px;
        }
        .profile-banner {
          height: 112px;
          background:
            radial-gradient(circle at 82% 15%, #ffffff30 0 38px, transparent 39px),
            radial-gradient(circle at 92% 100%, #ffffff20 0 70px, transparent 71px),
            linear-gradient(110deg, #155c39, #2f8956);
        }
        .profile-identity {
          padding: 0 30px 28px; display: flex; align-items: flex-end;
          gap: 20px; flex-wrap: wrap;
        }
        .profile-avatar {
          display: grid; place-items: center; flex-shrink: 0; width: 94px;
          height: 94px; margin-top: -43px; border: 5px solid white;
          border-radius: 24px; background: #e0f1e3; color: #176b42;
          font-size: 29px; font-weight: 800;
        }
        .profile-identity-info { flex: 1; min-width: 180px; padding-top: 15px; }
        .profile-identity-info h2 { margin: 0 0 8px; font-size: 23px; overflow-wrap: anywhere; }
        .profile-identity-info p { margin: 0; color: #7a887e; font-size: 13px; overflow-wrap: anywhere; }
        .profile-role {
          display: inline-flex; align-items: center; gap: 7px; padding: 8px 12px;
          margin-top: 12px; border-radius: 30px; background: #eaf6ec;
          color: #216b3e; font-size: 12px; font-weight: 800;
        }
        .profile-section { padding: 25px 30px; border-top: 1px solid #edf1ed; }
        .profile-section h3 { margin: 0 0 20px; font-size: 16px; }
        .profile-details {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px;
        }
        .profile-detail {
          display: flex; align-items: flex-start; gap: 13px; min-width: 0;
          padding: 17px; border: 1px solid #e8eee8; border-radius: 13px; background: #fcfdfc;
        }
        .profile-detail-icon {
          display: grid; place-items: center; flex-shrink: 0; width: 38px;
          height: 38px; border-radius: 11px; background: #edf6ee; font-size: 17px;
        }
        .profile-detail-label { margin: 1px 0 7px; color: #7a887e; font-size: 12px; }
        .profile-detail-value { margin: 0; font-size: 14px; font-weight: 700; overflow-wrap: anywhere; }
        .profile-security {
          display: flex; gap: 14px; align-items: flex-start; padding: 18px;
          border: 1px solid #dcecdf; border-radius: 14px; background: #f5fbf5;
        }
        .profile-security-icon { font-size: 22px; }
        .profile-security h4 { margin: 0 0 6px; font-size: 14px; }
        .profile-security p { margin: 0; color: #718176; font-size: 13px; line-height: 1.6; }
        .profile-actions {
          display: flex; justify-content: flex-end; gap: 12px;
          flex-wrap: wrap; margin-top: 24px;
        }
        .profile-footer { margin-top: 25px; color: #87948a; font-size: 12px; text-align: center; }
        @media (max-width: 600px) {
          .profile-page { padding: 24px 14px 35px; }
          .profile-identity { padding: 0 20px 23px; gap: 10px; }
          .profile-avatar { width: 76px; height: 76px; border-radius: 20px; }
          .profile-identity-info h2 { font-size: 19px; }
          .profile-section { padding: 22px 18px; }
          .profile-details { grid-template-columns: 1fr; }
          .profile-actions { justify-content: stretch; }
          .profile-actions button { flex: 1; }
        }
      `}</style>

      <div className="profile-container">
        <header className="profile-topbar">
          <div className="profile-brand">
            <div className="profile-brand-icon">🌱</div>
            <div>
              <h2>FarmConnect AI</h2>
              <p>{t.brandSubtitle}</p>
            </div>
          </div>

          <button className="profile-btn" onClick={() => navigate(-1)}>
            {t.back}
          </button>
        </header>

        <div className="profile-heading">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {message && (
          <div className="mb-5 rounded-lg bg-green-100 p-3 text-green-800">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="profile-card p-10 text-center text-gray-600">
            {t.loading}
          </div>
        ) : !error || profile.email ? (
          <>
            <section className="profile-card">
              <div className="profile-banner" />

              <div className="profile-identity">
                <div className="profile-avatar">{initials || "FC"}</div>

                <div className="profile-identity-info">
                  <h2>{displayName}</h2>
                  <p>{profile.email || email}</p>
                  <span className="profile-role">
                    ● {translatedRole} {lang === "hi" ? "खाता" : lang === "kn" ? "ಖಾತೆ" : "Account"}
                  </span>
                </div>
              </div>

              <div className="profile-section">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="!mb-0">{t.accountInfo}</h3>

                  {!editing && (
                    <button
                      className="profile-btn profile-primary-btn"
                      onClick={() => {
                        setMessage("");
                        setError("");
                        setEditing(true);
                      }}
                    >
                      {t.edit}
                    </button>
                  )}
                </div>

                {editing ? (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <label className="text-sm font-semibold">
                      {t.fullName}
                      <input
                        className={`${inputClass} mt-2`}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.namePlaceholder}
                      />
                    </label>

                    <label className="text-sm font-semibold">
                      {t.email}
                      <input
                        className={`${inputClass} mt-2 bg-gray-100`}
                        value={email}
                        disabled
                      />
                    </label>

                    <label className="text-sm font-semibold">
                      {t.phone}
                      <input
                        className={`${inputClass} mt-2`}
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.phonePlaceholder}
                      />
                    </label>

                    <label className="text-sm font-semibold">
                      {t.city}
                      <input
                        className={`${inputClass} mt-2`}
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder={t.cityPlaceholder}
                      />
                    </label>

                    <label className="text-sm font-semibold md:col-span-2">
                      {t.address}
                      <textarea
                        className={`${inputClass} mt-2`}
                        name="address"
                        rows={3}
                        value={formData.address}
                        onChange={handleChange}
                        placeholder={t.addressPlaceholder}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="profile-details">
                    {detail("👤", t.fullName, profile.name)}
                    {detail("✉️", t.email, profile.email)}
                    {detail("📱", t.phone, profile.phone)}
                    {detail("🏙️", t.city, profile.city)}
                    {detail("📍", t.address, profile.address)}
                    {detail("🌾", t.accountType, translatedRole)}
                  </div>
                )}
              </div>

              <div className="profile-section">
                <h3>{t.security}</h3>
                <div className="profile-security">
                  <div className="profile-security-icon">🛡️</div>
                  <div>
                    <h4>{t.securityTitle}</h4>
                    <p>{t.securityDescription}</p>
                  </div>
                </div>
              </div>
            </section>

            <div className="profile-actions">
              {editing ? (
                <>
                  <button
                    className="profile-btn"
                    onClick={handleCancel}
                    disabled={saving}
                  >
                    {t.cancel}
                  </button>

                  <button
                    className="profile-btn profile-primary-btn"
                    onClick={handleSave}
                    disabled={saving}
                  >
                    {saving ? t.saving : t.save}
                  </button>
                </>
              ) : (
                <button
                  className="profile-btn profile-primary-btn"
                  onClick={() => navigate(dashboardPath)}
                >
                  {t.dashboard}
                </button>
              )}
            </div>
          </>
        ) : null}

        <footer className="profile-footer">
          {t.footer}
        </footer>
      </div>
    </div>
  );
}

export default Profile;
