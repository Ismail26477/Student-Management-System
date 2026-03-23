import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, BookOpen, GraduationCap, Megaphone, CalendarCheck, CheckCheck, Trash2, Filter } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";
import { useNotifications, NotificationType } from "@/contexts/NotificationContext";

const typeConfig: Record<NotificationType, { icon: typeof CreditCard; color: string; label: string }> = {
  fee: { icon: CreditCard, color: "bg-destructive/10 text-destructive", label: "Fees" },
  result: { icon: GraduationCap, color: "bg-success/10 text-success", label: "Results" },
  announcement: { icon: Megaphone, color: "bg-primary/10 text-primary", label: "Alerts" },
  library: { icon: BookOpen, color: "bg-warning/10 text-warning", label: "Library" },
  attendance: { icon: CalendarCheck, color: "bg-info/10 text-info", label: "Attendance" },
};

type FilterType = "all" | NotificationType;

const Notifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotifications();
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = filter === "all" ? notifications : notifications.filter((n) => n.type === filter);
  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "fee", label: "Fees" },
    { key: "result", label: "Results" },
    { key: "announcement", label: "Alerts" },
    { key: "attendance", label: "Attendance" },
    { key: "library", label: "Library" },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Notifications" subtitle={unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"} showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-3">
          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button onClick={markAllAsRead} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium">
              <CheckCheck size={14} /> Mark all read
            </button>
            <button onClick={clearAll} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-xs font-medium">
              <Trash2 size={14} /> Clear all
            </button>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium transition ${
                  filter === f.key ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Notification List */}
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <Filter size={40} className="mx-auto text-muted-foreground/30 mb-3" />
                <p className="text-sm text-muted-foreground">No notifications</p>
              </motion.div>
            ) : (
              filtered.map((n, i) => {
                const config = typeConfig[n.type];
                const Icon = config.icon;
                return (
                  <motion.div
                    key={n.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => markAsRead(n.id)}
                    className={`stat-card flex items-start gap-3 cursor-pointer active:scale-[0.98] transition ${
                      !n.read ? "border-l-2 border-l-primary bg-primary/[0.02]" : ""
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${config.color} mt-0.5 flex-shrink-0`}>
                      <Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-foreground truncate">{n.title}</p>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.description}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${config.color}`}>{config.label}</span>
                        <span className="text-[10px] text-muted-foreground">{n.time}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Notifications;
