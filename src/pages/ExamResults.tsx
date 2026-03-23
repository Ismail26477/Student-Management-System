import { useState } from "react";
import { motion } from "framer-motion";
import { Download, TrendingUp, Award } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const semesters = [
  {
    name: "Semester 3",
    gpa: 8.4,
    totalCredits: 24,
    subjects: [
      { name: "Data Structures", code: "CS301", grade: "A", credits: 4, marks: 85 },
      { name: "Operating Systems", code: "CS302", grade: "A+", credits: 4, marks: 92 },
      { name: "Mathematics III", code: "MA301", grade: "B+", credits: 3, marks: 74 },
      { name: "Digital Logic", code: "CS303", grade: "A", credits: 4, marks: 82 },
      { name: "DS Lab", code: "CS311", grade: "A+", credits: 2, marks: 95 },
      { name: "Environmental Science", code: "HS301", grade: "B", credits: 3, marks: 68 },
    ],
  },
  {
    name: "Semester 2",
    gpa: 8.1,
    totalCredits: 22,
    subjects: [
      { name: "C Programming", code: "CS201", grade: "A", credits: 4, marks: 84 },
      { name: "Mathematics II", code: "MA201", grade: "B+", credits: 3, marks: 76 },
      { name: "Physics II", code: "PH201", grade: "A", credits: 3, marks: 80 },
      { name: "Electronics", code: "EC201", grade: "B+", credits: 4, marks: 72 },
      { name: "C Lab", code: "CS211", grade: "A+", credits: 2, marks: 93 },
    ],
  },
  {
    name: "Semester 1",
    gpa: 7.8,
    totalCredits: 22,
    subjects: [
      { name: "Mathematics I", code: "MA101", grade: "B+", credits: 3, marks: 73 },
      { name: "Physics I", code: "PH101", grade: "A", credits: 3, marks: 81 },
      { name: "Chemistry", code: "CH101", grade: "B", credits: 3, marks: 65 },
      { name: "English", code: "HS101", grade: "A+", credits: 2, marks: 90 },
      { name: "Engineering Graphics", code: "ME101", grade: "A", credits: 3, marks: 82 },
    ],
  },
];

const gradeColor: Record<string, string> = {
  "A+": "text-success font-bold",
  A: "text-success",
  "B+": "text-primary",
  B: "text-warning",
  C: "text-muted-foreground",
};

const ExamResults = () => {
  const [activeSem, setActiveSem] = useState(0);
  const sem = semesters[activeSem];

  // GPA bar chart
  const maxGpa = 10;

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Exam Results" subtitle="Semester-wise performance" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* CGPA Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl p-4 text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs opacity-80">Cumulative GPA</p>
                <p className="text-3xl font-bold mt-1">8.10</p>
                <p className="text-xs opacity-70 mt-0.5">Out of 10.0</p>
              </div>
              <div className="p-3 rounded-xl bg-white/20">
                <Award size={28} />
              </div>
            </div>
          </motion.div>

          {/* GPA Chart */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-primary" />
              <h3 className="text-sm font-semibold text-foreground">GPA Trend</h3>
            </div>
            <div className="flex items-end justify-around gap-2 h-24">
              {semesters.slice().reverse().map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-[10px] font-semibold text-foreground">{s.gpa}</span>
                  <div
                    className="w-full rounded-t-md transition-all"
                    style={{
                      height: `${(s.gpa / maxGpa) * 100}%`,
                      background: "var(--gradient-primary)",
                    }}
                  />
                  <span className="text-[9px] text-muted-foreground">S{semesters.length - i}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Semester selector */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {semesters.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveSem(i)}
                className={`badge-pill whitespace-nowrap transition ${
                  activeSem === i
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          {/* Results */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-semibold text-foreground">{sem.name} — GPA: {sem.gpa}</h3>
              <button className="flex items-center gap-1 text-xs text-primary font-medium">
                <Download size={12} /> Grade Card
              </button>
            </div>

            <div className="stat-card overflow-hidden">
              {/* Table header */}
              <div className="grid grid-cols-12 gap-1 pb-2 border-b border-border text-[10px] font-semibold text-muted-foreground uppercase">
                <div className="col-span-5">Subject</div>
                <div className="col-span-2 text-center">Code</div>
                <div className="col-span-2 text-center">Marks</div>
                <div className="col-span-1 text-center">Cr</div>
                <div className="col-span-2 text-center">Grade</div>
              </div>

              {sem.subjects.map((sub, i) => (
                <div key={i} className="grid grid-cols-12 gap-1 py-2 border-b border-border/50 last:border-0 items-center">
                  <div className="col-span-5 text-xs font-medium text-foreground truncate">{sub.name}</div>
                  <div className="col-span-2 text-[10px] text-muted-foreground text-center">{sub.code}</div>
                  <div className="col-span-2 text-xs text-foreground text-center">{sub.marks}</div>
                  <div className="col-span-1 text-[10px] text-muted-foreground text-center">{sub.credits}</div>
                  <div className={`col-span-2 text-xs text-center ${gradeColor[sub.grade] || "text-foreground"}`}>{sub.grade}</div>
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

export default ExamResults;
