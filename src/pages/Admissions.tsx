import { motion } from "framer-motion";
import { Check, Clock, FileText, Download } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const steps = [
  { label: "Application Submitted", date: "Jan 5, 2026", done: true },
  { label: "Documents Verified", date: "Jan 12, 2026", done: true },
  { label: "Entrance Exam", date: "Jan 20, 2026", done: true },
  { label: "Offer Letter Issued", date: "Feb 1, 2026", done: true },
  { label: "Fee Payment", date: "Pending", done: false },
  { label: "Enrollment Complete", date: "—", done: false },
];

const documents = [
  { name: "Application Form", status: "Verified" },
  { name: "10th Marksheet", status: "Verified" },
  { name: "12th Marksheet", status: "Verified" },
  { name: "Photo ID", status: "Pending" },
];

const Admissions = () => {
  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Admissions" subtitle="Track your admission status" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Timeline */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="stat-card">
            <h3 className="text-sm font-semibold text-foreground mb-3">Admission Progress</h3>
            <div className="space-y-0">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      step.done ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      {step.done ? <Check size={12} /> : <Clock size={12} />}
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`w-0.5 h-6 ${step.done ? "bg-success/30" : "bg-border"}`} />
                    )}
                  </div>
                  <div className="pb-4">
                    <p className={`text-sm font-medium ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Documents */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="text-sm font-semibold text-foreground mb-2.5">Documents</h3>
            <div className="space-y-2">
              {documents.map((doc, i) => (
                <div key={i} className="stat-card flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FileText size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">{doc.name}</span>
                  </div>
                  <span className={doc.status === "Verified" ? "badge-success" : "badge-warning"}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Offer Letter */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <button className="w-full stat-card flex items-center justify-center gap-2 py-3 text-primary font-semibold text-sm active:scale-[0.98] transition">
              <Download size={16} />
              Download Offer Letter
            </button>
          </motion.div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Admissions;
