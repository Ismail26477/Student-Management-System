import { motion } from "framer-motion";
import { Bell, CreditCard, Award, CalendarDays, BookOpen, Megaphone, Filter } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

type Category = "all" | "fees" | "exam" | "event" | "library" | "general";

const notifications = [
  {
    id: 1, title: "Fee Payment Reminder", body: "Your tuition fee of ₹45,000 is due on Mar 15, 2026. Pay now to avoid late charges.",
    category: "fees" as Category, icon: CreditCard, time: "2 hours ago", read: false, priority: "high",
  },
  {
    id: 2, title: "Mid-Term Exam Schedule Released", body: "Mid-term exams will begin from Mar 20, 2026. Download the schedule from Documents section.",
    category: "exam" as Category, icon: Award, time: "5 hours ago", read: false, priority: "high",
  },
  {
    id: 3, title: "Sports Day Registration Open", body: "Annual Sports Day is on Apr 5, 2026. Register for events before Mar 25.",
    category: "event" as Category, icon: CalendarDays, time: "1 day ago", read: true, priority: "medium",
  },
  {
    id: 4, title: "Library Book Overdue", body: "\"Data Structures by Cormen\" is overdue by 3 days. Return or renew to avoid fine.",
    category: "library" as Category, icon: BookOpen, time: "1 day ago", read: false, priority: "high",
  },
  {
    id: 5, title: "Semester Results Declared", body: "3rd semester results are now available. Check your results in the Exam Results section.",
    category: "exam" as Category, icon: Award, time: "2 days ago", read: true, priority: "medium",
  },
  {
    id: 6, title: "Campus WiFi Maintenance", body: "Campus WiFi will be under maintenance on Mar 8 from 10 PM to 6 AM.",
    category: "general" as Category, icon: Megaphone, time: "3 days ago", read: true, priority: "low",
  },
  {
    id: 7, title: "Hostel Mess Menu Updated", body: "New mess menu for March has been updated. Check the Hostel section for details.",
    category: "general" as Category, icon: Megaphone, time: "3 days ago", read: true, priority: "low",
  },
  {
    id: 8, title: "Scholarship Application Deadline", body: "Last date to apply for Merit Scholarship is Apr 15, 2026.",
    category: "fees" as Category, icon: CreditCard, time: "4 days ago", read: true, priority: "medium",
  },
  {
    id: 9, title: "Guest Lecture: AI in Healthcare", body: "Prof. Dr. Ramesh will deliver a guest lecture on Mar 12, 2026 at Auditorium.",
    category: "event" as Category, icon: CalendarDays, time: "5 days ago", read: true, priority: "low",
  },
  {
    id: 10, title: "Assignment Deadline Extended", body: "DBMS Assignment 3 deadline extended to Mar 18, 2026.",
    category: "exam" as Category, icon: Award, time: "5 days ago", read: true, priority: "low",
  },
];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "fees", label: "Fees" },
  { key: "exam", label: "Exams" },
  { key: "event", label: "Events" },
  { key: "library", label: "Library" },
  { key: "general", label: "General" },
];

const priorityColors = {
  high: "border-l-destructive",
  medium: "border-l-warning",
  low: "border-l-muted-foreground/30",
};

const Announcements = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered = activeCategory === "all"
    ? notifications
    : notifications.filter((n) => n.category === activeCategory);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Notifications" subtitle={`${unreadCount} unread alerts`} />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Category Filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-medium whitespace-nowrap transition ${
                  activeCategory === cat.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="space-y-2">
            {filtered.map((n, i) => {
              const Icon = n.icon;
              return (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`stat-card border-l-4 ${priorityColors[n.priority as keyof typeof priorityColors]} ${
                    !n.read ? "bg-primary/[0.02]" : ""
                  }`}
                >
                  <div className="flex gap-2.5">
                    <div className={`p-1.5 rounded-lg h-fit ${!n.read ? "bg-primary/10" : "bg-muted"}`}>
                      <Icon size={14} className={!n.read ? "text-primary" : "text-muted-foreground"} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <p className={`text-xs ${!n.read ? "font-semibold" : "font-medium"} text-foreground`}>
                          {n.title}
                        </p>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />}
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2">{n.body}</p>
                      <p className="text-[9px] text-muted-foreground/60 mt-1">{n.time}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Announcements;
