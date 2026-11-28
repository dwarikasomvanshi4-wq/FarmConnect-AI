
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Sprout,
  PlusCircle,
  ShoppingCart,
  IndianRupee,
  CloudSun,
  Mic,
  User,
  LogOut,
  Menu,
  X,
  CircleHelp,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

function Sidebar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const { language, translate } = useLanguage();

  // Read the role assigned during login.
  const role = (
    sessionStorage.getItem("userRole") ||
    localStorage.getItem("userRole") ||
    ""
  ).toLowerCase();

  const isFarmer = role === "farmer";
  const isBuyer = role === "buyer";

  const dashboardPath =
    isFarmer
      ? "/farmer-dashboard"
      : isBuyer
        ? "/buyer-dashboard"
        : "/login";

  // Farmer menu
  const farmerMenuItems = [
    {
      label: "Dashboard",
      path: "/farmer-dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Crops",
      path: "/my-crops",
      icon: Sprout,
    },
    {
      label: "Add Crop",
      path: "/add-crop",
      icon: PlusCircle,
    },
    {
      label: "Orders",
      path: "/orders",
      icon: ShoppingCart,
    },
    {
      label: "Earnings",
      path: "/earnings",
      icon: IndianRupee,
    },
    {
      label: "Weather",
      path: "/weather",
      icon: CloudSun,
    },
    {
      label: "Voice Assistant",
      path: "/voice",
      icon: Mic,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      label: "Help & Support",
      path: "/help-support",
      icon: CircleHelp,
    },
  ];

  // Buyer menu
  const buyerMenuItems = [
    {
      label: "Dashboard",
      path: "/buyer-dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Orders",
      path: "/buyer-orders",
      icon: ShoppingCart,
    },
    {
      label: "Weather",
      path: "/weather",
      icon: CloudSun,
    },
    {
      label: "Voice Assistant",
      path: "/voice",
      icon: Mic,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      label: "Help & Support",
      path: "/help-support",
      icon: CircleHelp,
    },
  ];

  const menuItems = isFarmer
    ? farmerMenuItems
    : isBuyer
      ? buyerMenuItems
      : [];

  const labels = [
    "Smart Agriculture Platform",
    ...menuItems.map((item) => item.label),
    "Logout",
    "Open menu",
    "Close menu",
  ];

  const [translatedLabels, setTranslatedLabels] = useState({});

  useEffect(() => {
    let cancelled = false;

    if (language === "en") {
      setTranslatedLabels({});
      return () => {
        cancelled = true;
      };
    }

    Promise.all(
      labels.map(async (label) => [
        label,
        await translate(label),
      ])
    )
      .then((entries) => {
        if (!cancelled) {
          setTranslatedLabels(Object.fromEntries(entries));
        }
      })
      .catch((error) => {
        console.error("Sidebar translation error:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [language, role]);

  const displayLabel = (label) =>
    translatedLabels[label] || label;

  // Logout clears authentication and role.
  const logout = () => {
    sessionStorage.clear();
    localStorage.clear();
    navigate("/", { replace: true });
  };

  // Navigate without changing the saved role.
  const goTo = (path) => {
    if (!sessionStorage.getItem("authToken")) {
      navigate("/login", { replace: true });
      return;
    }

    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-[60] rounded-xl bg-green-800 p-3 text-white shadow-lg lg:hidden"
        aria-label={displayLabel(
          isOpen ? "Close menu" : "Open menu"
        )}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 flex-col bg-green-800 text-white shadow-2xl transition-transform duration-300 ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Header */}
        <div className="border-b border-green-700 p-6">
          <h1 className="text-3xl font-bold">
            🌾 FarmConnect AI
          </h1>

          <p className="mt-2 text-sm text-green-200">
            {displayLabel("Smart Agriculture Platform")}
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-6 flex-1 space-y-2 overflow-y-auto px-4 pb-4">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                onClick={() => goTo(item.path)}
                className="flex w-full items-center gap-4 rounded-xl p-4 transition hover:bg-green-700"
              >
                <Icon size={22} />
                {displayLabel(item.label)}
              </button>
            );
          })}
        </nav>

        {/* Invalid Role Message */}
        {!isFarmer && !isBuyer && (
          <div className="px-4 pb-4 text-sm text-yellow-200">
            Please log in to access your dashboard.
            <button
              onClick={() => navigate("/login")}
              className="mt-2 block font-semibold underline"
            >
              Login
            </button>
          </div>
        )}

        {/* Logout */}
        <div className="border-t border-green-700 p-4">
          <button
            onClick={logout}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-500 py-3 font-semibold transition hover:bg-red-600"
          >
            <LogOut size={20} />
            {displayLabel("Logout")}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
