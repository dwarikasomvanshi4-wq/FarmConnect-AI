
import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import FarmerDashboard from "./pages/FarmerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";

import AddCrop from "./pages/AddCrop";
import MyCrops from "./pages/MyCrops";
import Weather from "./pages/Weather";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import BuyerOrders from "./pages/BuyerOrders";
import Profile from "./pages/Profile";
import Earnings from "./pages/Earnings";
import Voice from "./pages/Voice";

import BuyerChat from "./pages/BuyerChat";
import FarmerChat from "./pages/FarmerChat";

import Support from "./pages/Support";
import AdminDashboard from "./pages/AdminDashboard";
import MySupportRequests from "./pages/MySupportRequests";
import HelpSupport from "./pages/HelpSupport";

import GlobalChatWidget from "./components/GlobalChatWidget";
import { LanguageProvider } from "./i18n/LanguageContext";

// Get the logged-in user's role
function getUserRole() {
  return (
    sessionStorage.getItem("userRole") ||
    localStorage.getItem("userRole") ||
    ""
  ).toLowerCase();
}

// Redirect users to their own dashboard
function getDashboardPath(role) {
  if (role === "farmer") {
    return "/farmer-dashboard";
  }

  if (role === "buyer") {
    return "/buyer-dashboard";
  }

  if (role === "admin") {
    return "/admin-dashboard";
  }

  return "/login";
}

// General Authentication Protection
function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("authToken");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Role-Based Route Protection
function RoleRoute({ children, allowedRole }) {
  const token = sessionStorage.getItem("authToken");
  const role = getUserRole();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== allowedRole) {
    return (
      <Navigate
        to={getDashboardPath(role)}
        replace
      />
    );
  }

  return children;
}

// Admin Route Protection
function AdminRoute({ children }) {
  return (
    <RoleRoute allowedRole="admin">
      {children}
    </RoleRoute>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Farmer Dashboard - Farmer Only */}
        <Route
          path="/farmer-dashboard"
          element={
            <RoleRoute allowedRole="farmer">
              <FarmerDashboard />
            </RoleRoute>
          }
        />

        {/* Buyer Dashboard - Buyer Only */}
        <Route
          path="/buyer-dashboard"
          element={
            <RoleRoute allowedRole="buyer">
              <BuyerDashboard />
            </RoleRoute>
          }
        />

        {/* Admin Dashboard - Admin Only */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* Support Routes */}
        <Route
          path="/my-support-requests"
          element={
            <ProtectedRoute>
              <MySupportRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/help-support"
          element={
            <ProtectedRoute>
              <HelpSupport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/support"
          element={
            <ProtectedRoute>
              <Support />
            </ProtectedRoute>
          }
        />

        {/* Crop Routes - Farmer Only */}
        <Route
          path="/add-crop"
          element={
            <RoleRoute allowedRole="farmer">
              <AddCrop />
            </RoleRoute>
          }
        />

        <Route
          path="/my-crops"
          element={
            <RoleRoute allowedRole="farmer">
              <MyCrops />
            </RoleRoute>
          }
        />

        {/* Weather - Shared by Buyers and Farmers */}
        <Route
          path="/weather"
          element={
            <ProtectedRoute>
              <Weather />
            </ProtectedRoute>
          }
        />

        {/* Checkout - Buyer Only */}
        <Route
          path="/checkout"
          element={
            <RoleRoute allowedRole="buyer">
              <Checkout />
            </RoleRoute>
          }
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={
            <RoleRoute allowedRole="farmer">
              <Orders />
            </RoleRoute>
          }
        />

        <Route
          path="/buyer-orders"
          element={
            <RoleRoute allowedRole="buyer">
              <BuyerOrders />
            </RoleRoute>
          }
        />

        {/* Profile - Shared */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Earnings - Farmer Only */}
        <Route
          path="/earnings"
          element={
            <RoleRoute allowedRole="farmer">
              <Earnings />
            </RoleRoute>
          }
        />

        {/* Voice Assistant - Shared */}
        <Route
          path="/voice"
          element={
            <ProtectedRoute>
              <Voice />
            </ProtectedRoute>
          }
        />

        {/* Chat Routes */}
        <Route
          path="/buyer-chat/:orderId"
          element={
            <RoleRoute allowedRole="buyer">
              <BuyerChat />
            </RoleRoute>
          }
        />

        <Route
          path="/farmer-chat/:orderId"
          element={
            <RoleRoute allowedRole="farmer">
              <FarmerChat />
            </RoleRoute>
          }
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={
            <Navigate
              to={getDashboardPath(getUserRole())}
              replace
            />
          }
        />
      </Routes>

      {/* Global Chat */}
      <GlobalChatWidget />
    </LanguageProvider>
  );
}

export default App;
