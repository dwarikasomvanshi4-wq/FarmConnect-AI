
import { useState, useEffect } from "react";
import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    title: "Admin Dashboard",
    subtitle: "FarmConnect AI Support Management",
    refresh: "Refresh Requests",
    total: "Total Requests",
    pending: "Pending",
    inProgress: "In Progress",
    resolved: "Resolved",
    supportRequests: "Support Requests",
    loading: "Loading support requests...",
    empty: "No support requests found.",
    unableLoad: "Unable to load support requests.",
    unableUpdate: "Unable to update ticket status.",
    id: "ID",
    user: "User",
    category: "Category",
    description: "Description",
    date: "Date",
    status: "Status",
    action: "Action",
    na: "N/A",
  },
  hi: {
    title: "एडमिन डैशबोर्ड",
    subtitle: "FarmConnect AI सहायता प्रबंधन",
    refresh: "अनुरोध रीफ़्रेश करें",
    total: "कुल अनुरोध",
    pending: "लंबित",
    inProgress: "प्रगति में",
    resolved: "हल किए गए",
    supportRequests: "सहायता अनुरोध",
    loading: "सहायता अनुरोध लोड हो रहे हैं...",
    empty: "कोई सहायता अनुरोध नहीं मिला।",
    unableLoad: "सहायता अनुरोध लोड नहीं हो सके।",
    unableUpdate: "टिकट की स्थिति अपडेट नहीं हो सकी।",
    id: "आईडी",
    user: "उपयोगकर्ता",
    category: "श्रेणी",
    description: "विवरण",
    date: "तारीख",
    status: "स्थिति",
    action: "कार्रवाई",
    na: "उपलब्ध नहीं",
  },
  kn: {
    title: "ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    subtitle: "FarmConnect AI ಸಹಾಯ ನಿರ್ವಹಣೆ",
    refresh: "ವಿನಂತಿಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ",
    total: "ಒಟ್ಟು ವಿನಂತಿಗಳು",
    pending: "ಬಾಕಿ ಇದೆ",
    inProgress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    resolved: "ಪರಿಹರಿಸಲಾಗಿದೆ",
    supportRequests: "ಸಹಾಯ ವಿನಂತಿಗಳು",
    loading: "ಸಹಾಯ ವಿನಂತಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    empty: "ಯಾವುದೇ ಸಹಾಯ ವಿನಂತಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
    unableLoad: "ಸಹಾಯ ವಿನಂತಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    unableUpdate: "ಟಿಕೆಟ್ ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    id: "ಐಡಿ",
    user: "ಬಳಕೆದಾರರು",
    category: "ವರ್ಗ",
    description: "ವಿವರಣೆ",
    date: "ದಿನಾಂಕ",
    status: "ಸ್ಥಿತಿ",
    action: "ಕ್ರಿಯೆ",
    na: "ಲಭ್ಯವಿಲ್ಲ",
  },
};

function AdminDashboard() {
  const { language } = useLanguage();

  const currentLanguage = translations[language] ? language : "en";
  const ui = translations[currentLanguage];

  const [supportRequests, setSupportRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const statusLabels = {
    Pending: ui.pending,
    "In Progress": ui.inProgress,
    Resolved: ui.resolved,
  };

  const fetchSupportRequests = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/support-requests");

      setSupportRequests(response.data.support_requests || []);
      setError("");
    } catch (err) {
      console.error("Support requests error:", err);

      setError(
        err.response?.data?.message || ui.unableLoad
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupportRequests();
  }, []);

  const updateStatus = async (requestId, newStatus) => {
    try {
      await api.patch(
        `/admin/support-requests/${requestId}/status`,
        { status: newStatus }
      );

      setSupportRequests((previousRequests) =>
        previousRequests.map((request) =>
          request.id === requestId
            ? { ...request, status: newStatus }
            : request
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || ui.unableUpdate
      );
    }
  };

  const getStatusColor = (status) => {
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

  const pendingCount = supportRequests.filter(
    (request) => request.status === "Pending"
  ).length;

  const inProgressCount = supportRequests.filter(
    (request) => request.status === "In Progress"
  ).length;

  const resolvedCount = supportRequests.filter(
    (request) => request.status === "Resolved"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {ui.title}
          </h1>

          <p className="text-gray-500 mt-1">
            {ui.subtitle}
          </p>
        </div>

        <button
          onClick={fetchSupportRequests}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
        >
          {ui.refresh}
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">{ui.total}</p>

          <h2 className="text-3xl font-bold mt-2">
            {supportRequests.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-yellow-600">{ui.pending}</p>

          <h2 className="text-3xl font-bold mt-2">
            {pendingCount}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-blue-600">{ui.inProgress}</p>

          <h2 className="text-3xl font-bold mt-2">
            {inProgressCount}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-green-600">{ui.resolved}</p>

          <h2 className="text-3xl font-bold mt-2">
            {resolvedCount}
          </h2>
        </div>
      </div>

      {/* Support Requests */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">
            {ui.supportRequests}
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            {ui.loading}
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-600">
            {error}
          </div>
        ) : supportRequests.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            {ui.empty}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="p-4">{ui.id}</th>
                  <th className="p-4">{ui.user}</th>
                  <th className="p-4">{ui.category}</th>
                  <th className="p-4">{ui.description}</th>
                  <th className="p-4">{ui.date}</th>
                  <th className="p-4">{ui.status}</th>
                  <th className="p-4">{ui.action}</th>
                </tr>
              </thead>

              <tbody>
                {supportRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-4 font-medium">
                      #{request.id}
                    </td>

                    <td className="p-4">
                      <div className="font-medium">
                        {request.name}
                      </div>

                      <div className="text-sm text-gray-500">
                        {request.email}
                      </div>

                      <div className="text-xs text-gray-400">
                        {request.user_type}
                      </div>
                    </td>

                    <td className="p-4">
                      {request.category}
                    </td>

                    <td className="p-4 min-w-[250px] max-w-[350px]">
                      <p className="whitespace-pre-wrap break-words">
                        {request.description}
                      </p>
                    </td>

                    <td className="p-4 text-sm whitespace-nowrap">
                      {request.created_at
                        ? new Date(request.created_at).toLocaleString(
                            currentLanguage === "hi"
                              ? "hi-IN"
                              : currentLanguage === "kn"
                              ? "kn-IN"
                              : "en-IN"
                          )
                        : ui.na}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(request.status)}`}
                      >
                        {statusLabels[request.status] || request.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <select
                        value={request.status}
                        onChange={(e) =>
                          updateStatus(request.id, e.target.value)
                        }
                        className="border rounded-lg p-2 text-sm bg-white"
                      >
                        <option value="Pending">
                          {ui.pending}
                        </option>

                        <option value="In Progress">
                          {ui.inProgress}
                        </option>

                        <option value="Resolved">
                          {ui.resolved}
                        </option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
