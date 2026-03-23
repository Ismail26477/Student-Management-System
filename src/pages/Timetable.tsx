import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const timetableData: Record<string, { time: string; subject: string; teacher: string; room: string; type: string }[]> = {
  Monday: [
    { time: "09:00 - 10:00", subject: "Data Structures", teacher: "Dr. Gupta", room: "CS-201", type: "Lecture" },
    { time: "10:00 - 11:00", subject: "Operating Systems", teacher: "Prof. Rao", room: "CS-202", type: "Lecture" },
    { time: "11:15 - 12:15", subject: "Mathematics IV", teacher: "Dr. Singh", room: "M-105", type: "Lecture" },
    { time: "02:00 - 04:00", subject: "DS Lab", teacher: "Dr. Gupta", room: "Lab-3", type: "Lab" },
  ],
  Tuesday: [
    { time: "09:00 - 10:00", subject: "Computer Networks", teacher: "Prof. Kumar", room: "CS-203", type: "Lecture" },
    { time: "10:00 - 11:00", subject: "Data Structures", teacher: "Dr. Gupta", room: "CS-201", type: "Lecture" },
    { time: "11:15 - 12:15", subject: "Operating Systems", teacher: "Prof. Rao", room: "CS-202", type: "Lecture" },
    { time: "02:00 - 03:00", subject: "Soft Skills", teacher: "Ms. Patel", room: "GH-101", type: "Tutorial" },
  ],
  Wednesday: [
    { time: "09:00 - 10:00", subject: "Mathematics IV", teacher: "Dr. Singh", room: "M-105", type: "Lecture" },
    { time: "10:00 - 12:00", subject: "OS Lab", teacher: "Prof. Rao", room: "Lab-2", type: "Lab" },
    { time: "02:00 - 03:00", subject: "Computer Networks", teacher: "Prof. Kumar", room: "CS-203", type: "Lecture" },
  ],
  Thursday: [
    { time: "09:00 - 10:00", subject: "Data Structures", teacher: "Dr. Gupta", room: "CS-201", type: "Lecture" },
    { time: "10:00 - 11:00", subject: "Mathematics IV", teacher: "Dr. Singh", room: "M-105", type: "Lecture" },
    { time: "11:15 - 12:15", subject: "Computer Networks", teacher: "Prof. Kumar", room: "CS-203", type: "Lecture" },
    { time: "02:00 - 04:00", subject: "CN Lab", teacher: "Prof. Kumar", room: "Lab-4", type: "Lab" },
  ],
  Friday: [
    { time: "09:00 - 10:00", subject: "Operating Systems", teacher: "Prof. Rao", room: "CS-202", type: "Lecture" },
    { time: "10:00 - 11:00", subject: "Data Structures", teacher: "Dr. Gupta", room: "CS-201", type: "Lecture" },
    { time: "11:15 - 12:15", subject: "Soft Skills", teacher: "Ms. Patel", room: "GH-101", type: "Tutorial" },
  ],
  Saturday: [
    { time: "09:00 - 11:00", subject: "Project Work", teacher: "Dr. Gupta", room: "Lab-3", type: "Lab" },
  ],
};

const typeColors: Record<string, string> = {
  Lecture: "badge-info",
  Lab: "badge-success",
  Tutorial: "badge-warning",
};

const Timetable = () => {
  const today = new Date().getDay(); // 0=Sun
  const [activeDay, setActiveDay] = useState(today >= 1 && today <= 6 ? today - 1 : 0);

  const classes = timetableData[days[activeDay]] || [];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Timetable" subtitle="Your class schedule" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Day pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
            {days.map((day, i) => (
              <button
                key={day}
                onClick={() => setActiveDay(i)}
                className={`badge-pill whitespace-nowrap transition ${
                  activeDay === i
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          <h3 className="text-sm font-semibold text-foreground">{days[activeDay]}</h3>

          {/* Classes */}
          <div className="space-y-2">
            {classes.map((cls, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="stat-card"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{cls.subject}</p>
                    <p className="text-xs text-muted-foreground">{cls.teacher}</p>
                  </div>
                  <span className={typeColors[cls.type] || "badge-info"}>{cls.type}</span>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {cls.time}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={12} />
                    {cls.room}
                  </div>
                </div>
              </motion.div>
            ))}
            {classes.length === 0 && (
              <div className="stat-card text-center py-8">
                <p className="text-sm text-muted-foreground">No classes today 🎉</p>
              </div>
            )}
          </div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Timetable;
