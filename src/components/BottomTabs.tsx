import { useLocation, useNavigate } from "react-router-dom";
import { Home, CalendarCheck, CreditCard, Library, FileText, User } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const tabs = [
  { path: "/dashboard", labelKey: "home", icon: Home },
  { path: "/attendance", labelKey: "attendance", icon: CalendarCheck },
  { path: "/fees", labelKey: "fees", icon: CreditCard },
  { path: "/library", labelKey: "library", icon: Library },
  { path: "/documents", labelKey: "docs", icon: FileText },
  { path: "/profile", labelKey: "profile", icon: User },
];

const BottomTabs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <nav className="tab-bar">
      <div className="flex justify-around items-center">
        {tabs.map(({ path, labelKey, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`tab-item ${isActive ? "active" : ""}`}
            >
              <div className={`p-1 rounded-lg transition-colors ${isActive ? "bg-primary/10" : ""}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span>{t(labelKey)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabs;
