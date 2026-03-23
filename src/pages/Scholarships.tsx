import { motion } from "framer-motion";
import { GraduationCap, CheckCircle2, Clock, XCircle, IndianRupee, ChevronRight } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const scholarships = [
  {
    name: "Merit Scholarship",
    provider: "ABC Institute",
    amount: "₹50,000/year",
    deadline: "Apr 15, 2026",
    eligibility: "CGPA ≥ 8.5",
    status: "eligible",
    description: "For students with outstanding academic performance.",
  },
  {
    name: "National Scholarship Portal (NSP)",
    provider: "Govt. of India",
    amount: "₹20,000/year",
    deadline: "Mar 31, 2026",
    eligibility: "Family income < ₹8 LPA",
    status: "applied",
    appliedDate: "Feb 10, 2026",
    description: "Central government scholarship for economically weaker students.",
  },
  {
    name: "SC/ST Scholarship",
    provider: "State Government",
    amount: "Full Tuition",
    deadline: "May 1, 2026",
    eligibility: "SC/ST Category",
    status: "not_eligible",
    description: "Full tuition waiver for SC/ST category students.",
  },
  {
    name: "Sports Excellence Award",
    provider: "ABC Institute",
    amount: "₹30,000",
    deadline: "Apr 30, 2026",
    eligibility: "State/National level player",
    status: "eligible",
    description: "For students representing at state or national level sports.",
  },
  {
    name: "Women in Tech Scholarship",
    provider: "TechCorp Foundation",
    amount: "₹1,00,000",
    deadline: "Mar 20, 2026",
    eligibility: "Female CSE/IT students",
    status: "not_eligible",
    description: "Encouraging women in technology and engineering fields.",
  },
];

const myApplications = [
  { name: "National Scholarship Portal", status: "under_review", appliedOn: "Feb 10, 2026", amount: "₹20,000" },
  { name: "Merit Scholarship 2025", status: "approved", appliedOn: "Sep 5, 2025", amount: "₹50,000", disbursed: true },
];

type Tab = "available" | "my_apps";

const statusConfig = {
  eligible: { label: "Eligible", class: "bg-success/10 text-success", icon: CheckCircle2 },
  applied: { label: "Applied", class: "bg-primary/10 text-primary", icon: Clock },
  not_eligible: { label: "Not Eligible", class: "bg-muted text-muted-foreground", icon: XCircle },
  under_review: { label: "Under Review", class: "bg-warning/10 text-warning", icon: Clock },
  approved: { label: "Approved", class: "bg-success/10 text-success", icon: CheckCircle2 },
};

const Scholarships = () => {
  const [activeTab, setActiveTab] = useState<Tab>("available");

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Scholarships" subtitle="Financial aid & awards" />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          <div className="flex gap-2">
            {(["available", "my_apps"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium transition ${
                  activeTab === tab
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground"
                }`}
              >
                {tab === "available" ? "Available" : "My Applications"}
              </button>
            ))}
          </div>

          {activeTab === "available" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              {scholarships.map((s, i) => {
                const st = statusConfig[s.status as keyof typeof statusConfig];
                return (
                  <div key={i} className="stat-card space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground">{s.name}</p>
                        <p className="text-[10px] text-muted-foreground">{s.provider}</p>
                      </div>
                      <span className={`text-[9px] font-medium px-2 py-0.5 rounded-full ${st.class}`}>
                        {st.label}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{s.description}</p>
                    <div className="flex justify-between text-[10px]">
                      <span className="text-muted-foreground">Amount: <span className="font-semibold text-foreground">{s.amount}</span></span>
                      <span className="text-muted-foreground">Deadline: {s.deadline}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-muted-foreground">Eligibility: {s.eligibility}</span>
                      {s.status === "eligible" && (
                        <button className="text-[10px] font-semibold px-3 py-1 rounded-lg bg-primary text-primary-foreground">
                          Apply Now
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "my_apps" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              {myApplications.map((app, i) => {
                const st = statusConfig[app.status as keyof typeof statusConfig];
                return (
                  <div key={i} className="stat-card">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-semibold text-foreground">{app.name}</p>
                      <span className={`text-[9px] font-medium px-2 py-0.5 rounded-full ${st.class}`}>
                        {st.label}
                      </span>
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>Applied: {app.appliedOn}</span>
                      <span className="font-semibold text-foreground flex items-center gap-0.5">
                        <IndianRupee size={10} /> {app.amount}
                      </span>
                    </div>
                    {app.disbursed && (
                      <p className="text-[10px] mt-1 font-medium text-success">✓ Amount Disbursed</p>
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Scholarships;
