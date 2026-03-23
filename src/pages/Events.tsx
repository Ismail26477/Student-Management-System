import { motion } from "framer-motion";
import { CalendarDays, MapPin, Clock, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const events = [
  { title: "Mid-Term Examinations", date: "Mar 1–10, 2026", time: "9:00 AM", venue: "Exam Hall A & B", type: "Exam", registered: false },
  { title: "Tech Fest — CodeSpark 2026", date: "Mar 15, 2026", time: "10:00 AM", venue: "Main Auditorium", type: "Event", registered: true },
  { title: "Guest Lecture — AI in Healthcare", date: "Feb 28, 2026", time: "2:00 PM", venue: "Seminar Hall 2", type: "Lecture", registered: false },
  { title: "Sports Day", date: "Mar 20, 2026", time: "8:00 AM", venue: "Sports Ground", type: "Event", registered: true },
  { title: "Industry Visit — Infosys", date: "Apr 5, 2026", time: "9:00 AM", venue: "Infosys Campus, Pune", type: "Trip", registered: false },
  { title: "Parent-Teacher Meeting", date: "Mar 25, 2026", time: "11:00 AM", venue: "Conference Room", type: "Meeting", registered: false },
];

const typeColor: Record<string, string> = {
  Exam: "badge-destructive",
  Event: "badge-info",
  Lecture: "badge-warning",
  Trip: "badge-success",
  Meeting: "badge-pill bg-muted text-muted-foreground",
};

const Events = () => (
  <div className="flex min-h-screen justify-center bg-muted/40">
    <div className="mobile-container flex flex-col">
      <PageHeader title="Events" subtitle="Upcoming activities" showBack />

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-2">
        {events.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-foreground">{e.title}</p>
                  <span className={typeColor[e.type] || "badge-pill"}>{e.type}</span>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><CalendarDays size={11} /> {e.date}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={11} /> {e.time}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={11} /> {e.venue}</p>
                </div>
              </div>
            </div>
            {!e.registered ? (
              <button className="mt-2.5 w-full py-2 rounded-xl bg-primary/10 text-primary text-xs font-semibold active:scale-[0.98]">
                Register
              </button>
            ) : (
              <div className="mt-2.5 w-full py-2 rounded-xl bg-success/10 text-success text-xs font-semibold text-center flex items-center justify-center gap-1">
                <Users size={12} /> Registered
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <BottomTabs />
    </div>
  </div>
);

export default Events;
