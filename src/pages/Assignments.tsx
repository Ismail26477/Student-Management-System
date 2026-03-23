import { useState } from "react";
import { motion } from "framer-motion";
import { FileUp, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const tabs = ["Pending", "Submitted", "Graded"];

const assignments = [
  { title: "DSA Assignment 3 — Graphs", subject: "Data Structures", due: "Feb 22, 2026", status: "Pending", marks: null },
  { title: "OS Lab Report 5", subject: "Operating Systems", due: "Feb 25, 2026", status: "Pending", marks: null },
  { title: "DBMS ER Diagram Project", subject: "Database Systems", due: "Feb 18, 2026", status: "Submitted", marks: null },
  { title: "CN Socket Programming", subject: "Computer Networks", due: "Feb 15, 2026", status: "Graded", marks: "18/20" },
  { title: "DSA Assignment 2 — Trees", subject: "Data Structures", due: "Feb 8, 2026", status: "Graded", marks: "16/20" },
  { title: "Math Linear Algebra HW", subject: "Mathematics", due: "Feb 5, 2026", status: "Graded", marks: "9/10" },
];

const Assignments = () => {
  const [activeTab, setActiveTab] = useState("Pending");
  const filtered = assignments.filter((a) => a.status === activeTab);

  const statusIcon = (s: string) => {
    if (s === "Pending") return <Clock size={14} className="text-warning" />;
    if (s === "Submitted") return <FileUp size={14} className="text-info" />;
    return <CheckCircle2 size={14} className="text-success" />;
  };

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Assignments" subtitle="Track your submissions" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          <div className="flex gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`badge-pill flex-1 text-center transition ${
                  activeTab === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filtered.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="stat-card"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">{statusIcon(a.status)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.subject}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-xs text-muted-foreground">Due: {a.due}</span>
                      {a.marks && <span className="badge-success">{a.marks}</span>}
                    </div>
                  </div>
                </div>
                {a.status === "Pending" && (
                  <button className="mt-2.5 w-full py-2 rounded-xl bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center gap-1 active:scale-[0.98]">
                    <FileUp size={12} /> Upload Submission
                  </button>
                )}
              </motion.div>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">No assignments here</p>
            )}
          </div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Assignments;
