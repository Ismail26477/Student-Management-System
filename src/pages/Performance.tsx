import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Target, BookOpen } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell,
  LineChart, Line, CartesianGrid, Area, AreaChart,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const semesterGPA = [
  { sem: "Sem 1", gpa: 7.2 },
  { sem: "Sem 2", gpa: 7.8 },
  { sem: "Sem 3", gpa: 8.1 },
  { sem: "Sem 4", gpa: 8.5 },
];

const attendanceTrend = [
  { month: "Aug", pct: 88 },
  { month: "Sep", pct: 82 },
  { month: "Oct", pct: 91 },
  { month: "Nov", pct: 85 },
  { month: "Dec", pct: 78 },
  { month: "Jan", pct: 93 },
  { month: "Feb", pct: 89 },
];

const subjectMarks = [
  { subject: "Maths", marks: 82, total: 100 },
  { subject: "Physics", marks: 74, total: 100 },
  { subject: "DSA", marks: 91, total: 100 },
  { subject: "DBMS", marks: 88, total: 100 },
  { subject: "English", marks: 79, total: 100 },
  { subject: "OS", marks: 68, total: 100 },
];

const radarData = [
  { skill: "Maths", value: 82 },
  { skill: "Physics", value: 74 },
  { skill: "DSA", value: 91 },
  { skill: "DBMS", value: 88 },
  { skill: "English", value: 79 },
  { skill: "OS", value: 68 },
];

type Tab = "overview" | "subjects" | "trends";

const cardDelay = (i: number) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.06 } });

const Performance = () => {
  const [tab, setTab] = useState<Tab>("overview");

  const currentGPA = semesterGPA[semesterGPA.length - 1].gpa;
  const prevGPA = semesterGPA[semesterGPA.length - 2].gpa;
  const gpaChange = (currentGPA - prevGPA).toFixed(1);
  const avgAttendance = Math.round(attendanceTrend.reduce((s, d) => s + d.pct, 0) / attendanceTrend.length);
  const avgMarks = Math.round(subjectMarks.reduce((s, d) => s + d.marks, 0) / subjectMarks.length);

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Performance" subtitle="Analytics & insights" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-2">
            <motion.div {...cardDelay(0)} className="stat-card text-center">
              <div className="mx-auto w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-1.5">
                <Target size={16} className="text-primary" />
              </div>
              <p className="text-lg font-bold text-foreground">{currentGPA}</p>
              <p className="text-[10px] text-muted-foreground">CGPA</p>
              <p className={`text-[10px] font-medium flex items-center justify-center gap-0.5 mt-0.5 ${Number(gpaChange) >= 0 ? "text-success" : "text-destructive"}`}>
                {Number(gpaChange) >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {gpaChange}
              </p>
            </motion.div>
            <motion.div {...cardDelay(1)} className="stat-card text-center">
              <div className="mx-auto w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center mb-1.5">
                <BookOpen size={16} className="text-success" />
              </div>
              <p className="text-lg font-bold text-foreground">{avgAttendance}%</p>
              <p className="text-[10px] text-muted-foreground">Avg Attendance</p>
            </motion.div>
            <motion.div {...cardDelay(2)} className="stat-card text-center">
              <div className="mx-auto w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center mb-1.5">
                <TrendingUp size={16} className="text-warning" />
              </div>
              <p className="text-lg font-bold text-foreground">{avgMarks}%</p>
              <p className="text-[10px] text-muted-foreground">Avg Marks</p>
            </motion.div>
          </div>

          {/* Tab Switch */}
          <div className="flex gap-2">
            {(["overview", "subjects", "trends"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium transition capitalize ${
                  tab === t ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {/* GPA Progression */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-3">GPA Progression</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={semesterGPA} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                    <defs>
                      <linearGradient id="gpaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(27,96%,54%)" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(27,96%,54%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                    <XAxis dataKey="sem" tick={{ fontSize: 10, fill: "hsl(220,10%,46%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(220,10%,46%)" }} axisLine={false} tickLine={false} domain={[5, 10]} />
                    <Tooltip
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="gpa" stroke="hsl(27,96%,54%)" strokeWidth={2.5} fill="url(#gpaGrad)" dot={{ r: 4, fill: "hsl(27,96%,54%)", stroke: "#fff", strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Radar Chart */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-3">Skill Profile</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                    <PolarGrid stroke="hsl(220,13%,91%)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "hsl(220,10%,46%)" }} />
                    <PolarRadiusAxis tick={{ fontSize: 8 }} domain={[0, 100]} axisLine={false} />
                    <Radar dataKey="value" stroke="hsl(27,96%,54%)" fill="hsl(27,96%,54%)" fillOpacity={0.2} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {tab === "subjects" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {/* Subject Bar Chart */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-3">Subject-wise Marks</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={subjectMarks} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
                    <XAxis dataKey="subject" tick={{ fontSize: 9, fill: "hsl(220,10%,46%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(220,10%,46%)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                      formatter={(value: number) => [`${value}/100`, "Marks"]}
                    />
                    <Bar dataKey="marks" radius={[6, 6, 0, 0]}>
                      {subjectMarks.map((entry, i) => (
                        <Cell key={i} fill={entry.marks >= 80 ? "hsl(152,69%,42%)" : entry.marks >= 60 ? "hsl(27,96%,54%)" : "hsl(0,84%,60%)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-[10px] text-muted-foreground text-center mt-1">
                  🟢 ≥80 &nbsp; 🟠 60-79 &nbsp; 🔴 &lt;60
                </p>
              </div>

              {/* Subject Cards */}
              <div className="space-y-2">
                {subjectMarks.map((s, i) => (
                  <motion.div key={s.subject} {...cardDelay(i)} className="stat-card flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{s.subject}</p>
                      <p className="text-[10px] text-muted-foreground">Semester 4</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-base font-bold ${s.marks >= 80 ? "text-success" : s.marks >= 60 ? "text-primary" : "text-destructive"}`}>
                        {s.marks}
                      </p>
                      <p className="text-[10px] text-muted-foreground">out of {s.total}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "trends" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {/* Attendance Trend Line */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-3">Attendance Trend</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={attendanceTrend} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(220,10%,46%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(220,10%,46%)" }} axisLine={false} tickLine={false} domain={[60, 100]} />
                    <Tooltip
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                      formatter={(value: number) => [`${value}%`, "Attendance"]}
                    />
                    <Line type="monotone" dataKey="pct" stroke="hsl(152,69%,42%)" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(152,69%,42%)", stroke: "#fff", strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Monthly Marks Comparison */}
              <div className="stat-card">
                <h3 className="text-sm font-semibold text-foreground mb-3">Semester Comparison</h3>
                <div className="space-y-3">
                  {semesterGPA.map((s, i) => {
                    const pct = (s.gpa / 10) * 100;
                    return (
                      <motion.div key={s.sem} {...cardDelay(i)}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-foreground">{s.sem}</span>
                          <span className="text-xs font-bold text-primary">{s.gpa}</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                            className="h-full rounded-full bg-primary"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Insight Cards */}
              <div className="grid grid-cols-2 gap-2">
                <motion.div {...cardDelay(0)} className="stat-card">
                  <p className="text-[10px] text-muted-foreground mb-1">Best Subject</p>
                  <p className="text-sm font-bold text-success">DSA</p>
                  <p className="text-xs text-muted-foreground">91/100</p>
                </motion.div>
                <motion.div {...cardDelay(1)} className="stat-card">
                  <p className="text-[10px] text-muted-foreground mb-1">Needs Improvement</p>
                  <p className="text-sm font-bold text-destructive">OS</p>
                  <p className="text-xs text-muted-foreground">68/100</p>
                </motion.div>
                <motion.div {...cardDelay(2)} className="stat-card">
                  <p className="text-[10px] text-muted-foreground mb-1">Highest Attendance</p>
                  <p className="text-sm font-bold text-success">Jan</p>
                  <p className="text-xs text-muted-foreground">93%</p>
                </motion.div>
                <motion.div {...cardDelay(3)} className="stat-card">
                  <p className="text-[10px] text-muted-foreground mb-1">Lowest Attendance</p>
                  <p className="text-sm font-bold text-warning">Dec</p>
                  <p className="text-xs text-muted-foreground">78%</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Performance;
