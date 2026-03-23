import { useState } from "react";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, BookOpen, FileText, ClipboardList, CalendarCheck, Clock, Award, MessageCircle, CalendarDays, ClipboardCheck, Building2, Bus, GraduationCap, QrCode, Megaphone, Bell, User, Shield, HelpCircle } from "lucide-react";

const allPages = [
  { label: "Pay Fees", path: "/fees", icon: CreditCard },
  { label: "Library", path: "/library", icon: BookOpen },
  { label: "Documents", path: "/documents", icon: FileText },
  { label: "Admissions", path: "/admissions", icon: ClipboardList },
  { label: "Attendance", path: "/attendance", icon: CalendarCheck },
  { label: "Timetable", path: "/timetable", icon: Clock },
  { label: "Exam Results", path: "/results", icon: Award },
  { label: "Chat", path: "/chat", icon: MessageCircle },
  { label: "Assignments", path: "/assignments", icon: ClipboardCheck },
  { label: "Events", path: "/events", icon: CalendarDays },
  { label: "Hostel", path: "/hostel", icon: Building2 },
  { label: "Transport", path: "/transport", icon: Bus },
  { label: "Scholarships", path: "/scholarships", icon: GraduationCap },
  { label: "Digital ID", path: "/digital-id", icon: QrCode },
  { label: "Announcements", path: "/announcements", icon: Megaphone },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: User },
  { label: "Privacy & Security", path: "/privacy-security", icon: Shield },
  { label: "Help & Support", path: "/help-support", icon: HelpCircle },
];

const GlobalSearch = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filtered = query.trim()
    ? allPages.filter((p) => p.label.toLowerCase().includes(query.toLowerCase()))
    : allPages;

  const handleSelect = (path: string) => {
    setOpen(false);
    setQuery("");
    navigate(path);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl bg-card border border-border text-muted-foreground text-sm"
      >
        <Search size={16} />
        <span>Search features...</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm"
          >
            <div className="max-w-[430px] mx-auto px-4 pt-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-card border border-border">
                  <Search size={16} className="text-muted-foreground" />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search pages & features..."
                    className="flex-1 bg-transparent text-sm text-foreground outline-none"
                  />
                </div>
                <button onClick={() => { setOpen(false); setQuery(""); }} className="p-2 rounded-lg hover:bg-muted">
                  <X size={18} className="text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-1 max-h-[70vh] overflow-y-auto">
                {filtered.map((page) => (
                  <button
                    key={page.path}
                    onClick={() => handleSelect(page.path)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition text-left"
                  >
                    <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                      <page.icon size={16} />
                    </div>
                    <span className="text-sm font-medium text-foreground">{page.label}</span>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-8">No results found</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GlobalSearch;
