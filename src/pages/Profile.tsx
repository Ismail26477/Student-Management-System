import { motion } from "framer-motion";
import { ChevronRight, Bell, Shield, HelpCircle, LogOut, Moon, Sun, Edit3, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/contexts/LanguageContext";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const Profile = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  const menuItems = [
    { icon: Edit3, label: t("edit.profile"), path: "/edit-profile" },
    { icon: Bell, label: t("notification.settings"), path: "/notification-settings" },
    { icon: Shield, label: t("privacy.security"), path: "/privacy-security" },
    { icon: HelpCircle, label: t("help.support"), path: "/help-support" },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title={t("profile")} showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Student Info */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="stat-card flex items-center gap-3">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              AS
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-foreground">Arjun Sharma</h3>
              <p className="text-xs text-muted-foreground">STU-2024-0042 · B.Tech CSE</p>
              <p className="text-xs text-muted-foreground">ABC Institute of Technology</p>
            </div>
            <button onClick={() => navigate("/edit-profile")} className="p-2 rounded-lg hover:bg-muted">
              <Edit3 size={16} className="text-primary" />
            </button>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t("personal.details")}</h3>
            <div className="grid grid-cols-2 gap-y-2.5 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">{t("email")}</p>
                <p className="font-medium text-foreground">arjun@email.com</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("phone")}</p>
                <p className="font-medium text-foreground">+91 98765 43210</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("dob")}</p>
                <p className="font-medium text-foreground">Mar 15, 2004</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("blood.group")}</p>
                <p className="font-medium text-foreground">O+</p>
              </div>
            </div>
          </motion.div>

          {/* Language Toggle */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="stat-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Globe size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{t("language")}</p>
                  <p className="text-[10px] text-muted-foreground">{language === "en" ? "English" : "हिंदी"}</p>
                </div>
              </div>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold active:scale-95 transition"
              >
                {language === "en" ? "हि" : "EN"}
              </button>
            </div>
          </motion.div>

          {/* Dark Mode Toggle */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }} className="stat-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {theme === "dark" ? <Moon size={16} className="text-primary" /> : <Sun size={16} className="text-warning" />}
                <div>
                  <p className="text-sm font-medium text-foreground">{t("appearance")}</p>
                  <p className="text-[10px] text-muted-foreground">{theme === "dark" ? t("dark.mode") : t("light.mode")}</p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className={`rounded-full relative transition-colors ${theme === "dark" ? "bg-primary" : "bg-muted"}`}
                style={{ width: 40, height: 22 }}
              >
                <span
                  className={`absolute top-0.5 rounded-full bg-white shadow transition-transform ${theme === "dark" ? "translate-x-5" : "translate-x-0.5"}`}
                  style={{ width: 18, height: 18 }}
                />
              </button>
            </div>
          </motion.div>

          {/* Menu */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="stat-card space-y-0.5">
            {menuItems.map((item, i) => (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center justify-between py-2.5 hover:bg-muted/50 rounded-lg px-1 transition"
              >
                <div className="flex items-center gap-2.5">
                  <item.icon size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight size={14} className="text-muted-foreground" />
              </button>
            ))}
          </motion.div>

          {/* Logout */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <button
              onClick={() => navigate("/")}
              className="w-full stat-card flex items-center justify-center gap-2 py-3 text-destructive font-semibold text-sm active:scale-[0.98] transition"
            >
              <LogOut size={16} />
              {t("sign.out")}
            </button>
          </motion.div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Profile;
