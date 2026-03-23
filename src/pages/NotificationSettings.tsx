import { motion } from "framer-motion";
import { Bell, CreditCard, BookOpen, GraduationCap, Megaphone, CalendarDays, MessageCircle } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

interface NotifPref {
  label: string;
  desc: string;
  icon: typeof Bell;
  color: string;
  key: string;
}

const preferences: NotifPref[] = [
  { label: "Fee Reminders", desc: "Payment due dates & receipts", icon: CreditCard, color: "bg-destructive/10 text-destructive", key: "fees" },
  { label: "Exam Alerts", desc: "Schedule, results & hall tickets", icon: GraduationCap, color: "bg-warning/10 text-warning", key: "exams" },
  { label: "Library", desc: "Due dates, fines & new arrivals", icon: BookOpen, color: "bg-accent/10 text-accent", key: "library" },
  { label: "Announcements", desc: "Institute notices & updates", icon: Megaphone, color: "bg-primary/10 text-primary", key: "announcements" },
  { label: "Events", desc: "Upcoming events & registrations", icon: CalendarDays, color: "bg-success/10 text-success", key: "events" },
  { label: "Messages", desc: "Chat messages from faculty", icon: MessageCircle, color: "bg-info/10 text-info", key: "messages" },
];

const NotificationSettings = () => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    fees: true, exams: true, library: true, announcements: true, events: false, messages: true,
  });
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);

  const Toggle = ({ value, onToggle }: { value: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={`rounded-full relative transition-colors ${value ? "bg-primary" : "bg-muted"}`}
      style={{ width: 40, height: 22 }}
    >
      <span
        className={`absolute top-0.5 rounded-full bg-white shadow transition-transform ${value ? "translate-x-5" : "translate-x-0.5"}`}
        style={{ width: 18, height: 18 }}
      />
    </button>
  );

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Notification Settings" showBack />
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Global */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="stat-card space-y-1">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2.5">
                <Bell size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Push Notifications</p>
                  <p className="text-[10px] text-muted-foreground">Receive alerts on your device</p>
                </div>
              </div>
              <Toggle value={pushEnabled} onToggle={() => setPushEnabled(!pushEnabled)} />
            </div>
            <div className="flex items-center justify-between py-2 border-t border-border">
              <div className="flex items-center gap-2.5">
                <Bell size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Email Notifications</p>
                  <p className="text-[10px] text-muted-foreground">Get alerts via email</p>
                </div>
              </div>
              <Toggle value={emailEnabled} onToggle={() => setEmailEnabled(!emailEnabled)} />
            </div>
          </motion.div>

          {/* Per-category */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-sm font-semibold text-foreground mb-2">Categories</h2>
            <div className="stat-card space-y-1">
              {preferences.map((pref) => (
                <div key={pref.key} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-lg ${pref.color}`}>
                      <pref.icon size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{pref.label}</p>
                      <p className="text-[10px] text-muted-foreground">{pref.desc}</p>
                    </div>
                  </div>
                  <Toggle
                    value={enabled[pref.key]}
                    onToggle={() => setEnabled({ ...enabled, [pref.key]: !enabled[pref.key] })}
                  />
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

export default NotificationSettings;
