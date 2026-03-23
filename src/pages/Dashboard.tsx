import { motion } from "framer-motion";
import { Bell, CreditCard, BookOpen, FileText, ClipboardList, ChevronRight, CalendarCheck, Clock, Award, CalendarDays, ClipboardCheck, Building2, Bus, GraduationCap, QrCode, Megaphone, MapPin, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "@/contexts/NotificationContext";
import { useLanguage } from "@/contexts/LanguageContext";
import BottomTabs from "@/components/BottomTabs";
import GlobalSearch from "@/components/GlobalSearch";

const quickActions = [
  { icon: CreditCard, labelKey: "pay.fees", color: "bg-primary/10 text-primary", path: "/fees" },
  { icon: BookOpen, labelKey: "library", color: "bg-accent/10 text-accent", path: "/library" },
  { icon: FileText, labelKey: "documents", color: "bg-warning/10 text-warning", path: "/documents" },
  { icon: CalendarCheck, labelKey: "attendance", color: "bg-info/10 text-info", path: "/attendance" },
  { icon: Clock, labelKey: "timetable", color: "bg-accent/10 text-accent", path: "/timetable" },
  { icon: Award, labelKey: "results", color: "bg-warning/10 text-warning", path: "/results" },
  { icon: BarChart3, labelKey: "performance", color: "bg-primary/10 text-primary", path: "/performance" },
  { icon: ClipboardCheck, labelKey: "assignments", color: "bg-destructive/10 text-destructive", path: "/assignments" },
  { icon: CalendarDays, labelKey: "events", color: "bg-success/10 text-success", path: "/events" },
  { icon: Building2, labelKey: "hostel", color: "bg-info/10 text-info", path: "/hostel" },
  { icon: Bus, labelKey: "transport", color: "bg-accent/10 text-accent", path: "/transport" },
  { icon: GraduationCap, labelKey: "scholarships", color: "bg-warning/10 text-warning", path: "/scholarships" },
  { icon: QrCode, labelKey: "digital.id", color: "bg-primary/10 text-primary", path: "/digital-id" },
  { icon: Megaphone, labelKey: "alerts", color: "bg-destructive/10 text-destructive", path: "/announcements" },
  { icon: MapPin, labelKey: "tracker", color: "bg-info/10 text-info", path: "/campus-tracker" },
];

const announcements = [
  { title: "Mid-Term Exam Schedule Released", date: "Feb 15, 2026", type: "exam" },
  { title: "Library Fine Waiver — This Week Only", date: "Feb 14, 2026", type: "library" },
  { title: "Sports Day Registration Open", date: "Feb 12, 2026", type: "event" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { unreadCount } = useNotifications();
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        {/* Header */}
        <div className="page-header flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold text-primary-foreground">
              AS
            </div>
            <div>
              <p className="page-header-subtitle">{t("good.morning")}</p>
              <h1 className="page-header-title">Arjun Sharma</h1>
            </div>
          </div>
          <button
            onClick={() => navigate("/notifications")}
            className="relative p-2 rounded-lg hover:bg-white/10"
          >
            <Bell size={18} className="text-primary-foreground" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-destructive flex items-center justify-center text-[10px] font-bold text-destructive-foreground px-1">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlobalSearch />
          </motion.div>

          {/* Institute Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="stat-card"
          >
            <p className="text-xs text-muted-foreground">{t("institute")}</p>
            <p className="text-sm font-semibold text-foreground">ABC Institute of Technology</p>
            <p className="text-xs text-muted-foreground mt-0.5">{t("course")}: B.Tech CSE — Semester 4</p>
          </motion.div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
              <p className="text-xs text-muted-foreground">{t("fees.due")}</p>
              <p className="text-lg font-bold text-destructive">₹25,000</p>
              <p className="text-xs text-muted-foreground">{t("due")}: Mar 15</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="stat-card">
              <p className="text-xs text-muted-foreground">{t("library.books")}</p>
              <p className="text-lg font-bold text-foreground">3</p>
              <p className="text-xs text-destructive">1 {t("overdue")}</p>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-sm font-semibold text-foreground mb-2.5">{t("quick.actions")}</h2>
            <div className="grid grid-cols-4 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.labelKey}
                  onClick={() => navigate(action.path)}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border hover:shadow-sm transition active:scale-95"
                >
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon size={18} />
                  </div>
                  <span className="text-[10px] font-medium text-foreground">{t(action.labelKey)}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Announcements */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-semibold text-foreground">{t("announcements")}</h2>
              <button onClick={() => navigate("/announcements")} className="text-xs text-primary font-medium">{t("view.all")}</button>
            </div>
            <div className="space-y-2">
              {announcements.map((item, i) => (
                <div key={i} className="stat-card flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground flex-shrink-0 ml-2" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Dashboard;
