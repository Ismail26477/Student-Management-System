import { motion } from "framer-motion";
import { Download } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";
import { toast } from "@/hooks/use-toast";

const invoices = [
  { id: "INV-2026-001", desc: "Semester 4 Tuition", amount: "₹25,000", due: "Mar 15, 2026", status: "Unpaid" },
  { id: "INV-2026-002", desc: "Hostel Fee — Sem 4", amount: "₹18,000", due: "Mar 20, 2026", status: "Unpaid" },
  { id: "INV-2026-003", desc: "Lab Fee — Sem 4", amount: "₹5,000", due: "Mar 15, 2026", status: "Unpaid" },
  { id: "INV-2025-006", desc: "Semester 3 Tuition", amount: "₹25,000", due: "Sep 15, 2025", status: "Paid" },
  { id: "INV-2025-005", desc: "Hostel Fee — Sem 3", amount: "₹18,000", due: "Aug 1, 2025", status: "Paid" },
  { id: "INV-2025-004", desc: "Lab Fee — Sem 3", amount: "₹5,000", due: "Aug 1, 2025", status: "Paid" },
  { id: "INV-2025-003", desc: "Semester 2 Tuition", amount: "₹25,000", due: "Mar 15, 2025", status: "Paid" },
];

const Fees = () => {
  const unpaid = invoices.filter((i) => i.status === "Unpaid");
  const paid = invoices.filter((i) => i.status === "Paid");
  const totalDue = "₹48,000";

  const handlePay = (desc: string) => {
    toast({ title: "Payment Initiated", description: `Processing payment for ${desc}` });
  };

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Fees" subtitle="Manage your payments" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Outstanding Balance */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl p-4 text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            <p className="text-xs opacity-80">Total Outstanding</p>
            <p className="text-2xl font-bold mt-1">{totalDue}</p>
            <p className="text-xs opacity-70 mt-0.5">{unpaid.length} pending payments</p>
          </motion.div>

          {/* Unpaid — each with Pay Now */}
          {unpaid.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h3 className="text-sm font-semibold text-foreground mb-2.5">Pending Payments</h3>
              <div className="space-y-2">
                {unpaid.map((inv) => (
                  <div key={inv.id} className="stat-card">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground">{inv.desc}</p>
                          <span className="badge-destructive">Unpaid</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{inv.id} · Due: {inv.due}</p>
                      </div>
                      <span className="text-sm font-semibold text-foreground ml-2">{inv.amount}</span>
                    </div>
                    <button
                      onClick={() => handlePay(inv.desc)}
                      className="mt-2.5 w-full py-2 rounded-xl text-xs font-semibold text-primary-foreground transition active:scale-[0.98]"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      Pay Now — {inv.amount}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Paid History */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="text-sm font-semibold text-foreground mb-2.5">Payment History</h3>
            <div className="space-y-2">
              {paid.map((inv) => (
                <div key={inv.id} className="stat-card flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">{inv.desc}</p>
                      <span className="badge-success">Paid</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{inv.id} · {inv.due}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-2">
                    <span className="text-sm font-semibold text-foreground">{inv.amount}</span>
                    <button className="p-1 text-muted-foreground hover:text-primary">
                      <Download size={14} />
                    </button>
                  </div>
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

export default Fees;
