import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, BarChart3, MapPin } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";
import GPSAttendanceCheckIn from "@/components/attendance/GPSAttendanceCheckIn";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const attendanceData: Record<number, "present" | "absent" | "leave" | "holiday"> = {
  1: "present", 2: "present", 3: "present", 4: "present", 5: "present",
  6: "holiday", 7: "holiday", 8: "absent", 9: "present", 10: "present",
  11: "present", 12: "leave", 13: "holiday", 14: "holiday", 15: "present",
  16: "present",
};

const statusColors: Record<string, string> = {
  present: "bg-success text-success-foreground",
  absent: "bg-destructive text-destructive-foreground",
  leave: "bg-warning text-warning-foreground",
  holiday: "bg-muted text-muted-foreground",
};

const statusDot: Record<string, string> = {
  present: "bg-success",
  absent: "bg-destructive",
  leave: "bg-warning",
  holiday: "bg-muted-foreground/40",
};

// Subject-wise attendance for chart
const subjectData = [
  { subject: "Maths", attendance: 92 },
  { subject: "Physics", attendance: 85 },
  { subject: "DSA", attendance: 78 },
  { subject: "DBMS", attendance: 95 },
  { subject: "English", attendance: 88 },
  { subject: "OS", attendance: 72 },
];

const PIE_COLORS = ["hsl(152,69%,42%)", "hsl(0,84%,60%)", "hsl(38,92%,50%)", "hsl(215,14%,80%)"];

type Tab = "calendar" | "analytics" | "checkin";

const Attendance = () => {
  const [month, setMonth] = useState(1);
  const [year] = useState(2026);
  const [activeTab, setActiveTab] = useState<Tab>("checkin");

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const totalPresent = Object.values(attendanceData).filter(v => v === "present").length;
  const totalAbsent = Object.values(attendanceData).filter(v => v === "absent").length;
  const totalLeave = Object.values(attendanceData).filter(v => v === "leave").length;
  const totalHoliday = Object.values(attendanceData).filter(v => v === "holiday").length;
  const totalWorking = totalPresent + totalAbsent + totalLeave;
  const percentage = totalWorking > 0 ? Math.round((totalPresent / totalWorking) * 100) : 0;

  const pieData = [
    { name: "Present", value: totalPresent },
    { name: "Absent", value: totalAbsent },
    { name: "Leave", value: totalLeave },
    { name: "Holiday", value: totalHoliday },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Attendance" subtitle="Track your attendance" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Summary */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2">
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-success">{percentage}%</p>
              <p className="text-[10px] text-muted-foreground">Overall</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-success">{totalPresent}</p>
              <p className="text-[10px] text-muted-foreground">Present</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-destructive">{totalAbsent}</p>
              <p className="text-[10px] text-muted-foreground">Absent</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-warning">{totalLeave}</p>
              <p className="text-[10px] text-muted-foreground">Leave</p>
            </div>
          </motion.div>

          {/* Tab Switch */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("checkin")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition ${activeTab === "checkin" ? "bg-success text-success-foreground" : "bg-card border border-border text-muted-foreground"}`}
            >
              <MapPin size={14} />
              Check In
            </button>
            <button
              onClick={() => setActiveTab("calendar")}
              className={`flex-1 py-2 rounded-xl text-xs font-medium transition ${activeTab === "calendar" ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground"}`}
            >
              Calendar
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition ${activeTab === "analytics" ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground"}`}
            >
              <BarChart3 size={14} />
              Analytics
            </button>
          </div>

          {activeTab === "checkin" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <GPSAttendanceCheckIn />
            </motion.div>
          )}

          {activeTab === "calendar" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <button onClick={() => setMonth(m => Math.max(0, m - 1))} className="p-1 rounded-lg hover:bg-muted">
                  <ChevronLeft size={16} className="text-muted-foreground" />
                </button>
                <h3 className="text-sm font-semibold text-foreground">{months[month]} {year}</h3>
                <button onClick={() => setMonth(m => Math.min(11, m + 1))} className="p-1 rounded-lg hover:bg-muted">
                  <ChevronRight size={16} className="text-muted-foreground" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-1">
                {dayNames.map(d => (
                  <div key={d} className="text-center text-[10px] font-medium text-muted-foreground py-1">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const status = attendanceData[day];
                  return (
                    <div
                      key={day}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${status ? statusColors[status] : "text-foreground"}`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-border">
                {Object.entries(statusDot).map(([key, cls]) => (
                  <div key={key} className="flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${cls}`} />
                    <span className="text-[10px] text-muted-foreground capitalize">{key}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {/* Pie Chart */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-2">Attendance Breakdown</h3>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                        labelStyle={{ color: "hsl(var(--foreground))" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-center gap-4 mt-1">
                  {pieData.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                      <span className="text-[10px] text-muted-foreground">{d.name} ({d.value})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subject Bar Chart */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-2">Subject-wise Attendance</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={subjectData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                    <XAxis dataKey="subject" tick={{ fontSize: 10, fill: "hsl(215,14%,50%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(215,14%,50%)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                      formatter={(value: number) => [`${value}%`, "Attendance"]}
                    />
                    <Bar dataKey="attendance" radius={[6, 6, 0, 0]} fill="hsl(211,87%,55%)">
                      {subjectData.map((entry, i) => (
                        <Cell key={i} fill={entry.attendance >= 85 ? "hsl(152,69%,42%)" : entry.attendance >= 75 ? "hsl(38,92%,50%)" : "hsl(0,84%,60%)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-[10px] text-muted-foreground text-center mt-1">
                  🟢 ≥85% &nbsp; 🟡 75-84% &nbsp; 🔴 &lt;75%
                </p>
              </div>
            </motion.div>
          )}
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Attendance;
