import { motion } from "framer-motion";
import { QrCode, Download, Share2, User } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const studentData = {
  name: "Arjun Sharma",
  rollNo: "CSE2024001",
  course: "B.Tech Computer Science",
  semester: "4th Semester",
  institute: "ABC Institute of Technology",
  dob: "May 15, 2005",
  bloodGroup: "O+",
  phone: "+91 98765 43210",
  email: "arjun.sharma@abcinstitute.edu",
  address: "Green Park Colony, Bangalore - 560001",
  validTill: "Jun 30, 2026",
  admissionYear: "2024",
};

const DigitalID = () => {
  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Digital ID" subtitle="Student identity card" />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* ID Card Front */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
            {/* Card Header */}
            <div className="bg-gradient-to-r from-primary to-primary/80 px-4 py-3 text-center">
              <p className="text-[10px] font-medium text-primary-foreground/80 tracking-wider uppercase">
                Student Identity Card
              </p>
              <p className="text-sm font-bold text-primary-foreground">{studentData.institute}</p>
            </div>

            {/* Card Body */}
            <div className="bg-card p-4 space-y-3">
              <div className="flex gap-3 items-start">
                {/* Photo Placeholder */}
                <div className="w-20 h-24 rounded-lg bg-muted flex items-center justify-center border border-border flex-shrink-0">
                  <User size={32} className="text-muted-foreground" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-base font-bold text-foreground">{studentData.name}</p>
                  <p className="text-xs text-primary font-semibold">{studentData.rollNo}</p>
                  <p className="text-[10px] text-muted-foreground">{studentData.course}</p>
                  <p className="text-[10px] text-muted-foreground">{studentData.semester}</p>
                </div>
              </div>

              <div className="border-t border-border pt-2 grid grid-cols-2 gap-y-1.5">
                {[
                  ["DOB", studentData.dob],
                  ["Blood", studentData.bloodGroup],
                  ["Phone", studentData.phone],
                  ["Admission", studentData.admissionYear],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[9px] text-muted-foreground">{k}</p>
                    <p className="text-[10px] font-medium text-foreground">{v}</p>
                  </div>
                ))}
              </div>

              {/* QR Code */}
              <div className="flex items-center justify-center py-3">
                <div className="w-28 h-28 bg-muted rounded-xl flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center">
                    <QrCode size={48} className="text-foreground mx-auto mb-1" />
                    <p className="text-[8px] text-muted-foreground">Scan to verify</p>
                  </div>
                </div>
              </div>

              {/* Valid Till */}
              <div className="text-center">
                <p className="text-[9px] text-muted-foreground">Valid Till</p>
                <p className="text-xs font-bold text-primary">{studentData.validTill}</p>
              </div>
            </div>

            {/* Card Footer */}
            <div className="bg-primary/5 px-4 py-2 text-center">
              <p className="text-[8px] text-muted-foreground">
                This is a digitally verified student ID. If found, please return to the institute.
              </p>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="stat-card space-y-2"
          >
            <h3 className="text-xs font-semibold text-foreground">Contact Information</h3>
            <div className="space-y-1.5">
              {[
                ["Email", studentData.email],
                ["Address", studentData.address],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[9px] text-muted-foreground">{k}</p>
                  <p className="text-[10px] font-medium text-foreground">{v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold">
              <Download size={14} /> Download PDF
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs font-semibold">
              <Share2 size={14} /> Share
            </button>
          </div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default DigitalID;
