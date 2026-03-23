import { motion } from "framer-motion";
import { Building2, UtensilsCrossed, CreditCard, UserCheck, Bed, Clock, ChevronRight } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const roomDetails = {
  hostelName: "Boys Hostel — Block A",
  roomNo: "A-204",
  floor: "2nd Floor",
  roomType: "Double Sharing",
  roommate: "Rahul Verma",
  warden: "Mr. Suresh Kumar",
  wardenContact: "+91 98765 43210",
  checkIn: "Aug 1, 2025",
};

const messMenu = [
  { day: "Monday", breakfast: "Poha, Tea", lunch: "Dal, Rice, Roti, Sabzi", dinner: "Paneer Curry, Roti, Rice" },
  { day: "Tuesday", breakfast: "Idli, Sambar", lunch: "Rajma, Rice, Roti", dinner: "Chole, Rice, Roti" },
  { day: "Wednesday", breakfast: "Paratha, Curd", lunch: "Dal Fry, Rice, Roti", dinner: "Mix Veg, Roti, Rice" },
  { day: "Thursday", breakfast: "Upma, Tea", lunch: "Kadhi, Rice, Roti", dinner: "Dal Makhani, Roti" },
  { day: "Friday", breakfast: "Bread, Butter, Eggs", lunch: "Aloo Gobi, Rice, Roti", dinner: "Biryani, Raita" },
  { day: "Saturday", breakfast: "Dosa, Chutney", lunch: "Sambar Rice, Roti", dinner: "Pav Bhaji" },
  { day: "Sunday", breakfast: "Chole Bhature", lunch: "Special Thali", dinner: "Fried Rice, Manchurian" },
];

const hostelFees = [
  { label: "Room Rent", amount: "₹15,000", status: "paid", due: "" },
  { label: "Mess Fee (Mar)", amount: "₹4,500", status: "unpaid", due: "Mar 5, 2026" },
  { label: "Maintenance", amount: "₹2,000", status: "unpaid", due: "Mar 10, 2026" },
];

const visitorRequests = [
  { name: "Mr. Sharma (Father)", date: "Feb 28, 2026", status: "approved" },
  { name: "Priya Sharma (Sister)", date: "Mar 2, 2026", status: "pending" },
];

type Tab = "room" | "mess" | "fees" | "visitors";

const Hostel = () => {
  const [activeTab, setActiveTab] = useState<Tab>("room");
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todayMenu = messMenu.find((m) => m.day === today) || messMenu[0];

  const tabs: { key: Tab; label: string; icon: typeof Building2 }[] = [
    { key: "room", label: "Room", icon: Bed },
    { key: "mess", label: "Mess", icon: UtensilsCrossed },
    { key: "fees", label: "Fees", icon: CreditCard },
    { key: "visitors", label: "Visitors", icon: UserCheck },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Hostel" subtitle="Room & mess management" />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Tabs */}
          <div className="flex gap-2">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition ${
                  activeTab === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground"
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          {activeTab === "room" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div className="stat-card space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <Building2 size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">{roomDetails.hostelName}</h3>
                </div>
                {[
                  ["Room No.", roomDetails.roomNo],
                  ["Floor", roomDetails.floor],
                  ["Type", roomDetails.roomType],
                  ["Roommate", roomDetails.roommate],
                  ["Warden", roomDetails.warden],
                  ["Contact", roomDetails.wardenContact],
                  ["Check-in", roomDetails.checkIn],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium text-foreground">{v}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "mess" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div className="stat-card border-l-4 border-l-primary">
                <p className="text-xs text-muted-foreground mb-1">Today's Menu — {todayMenu.day}</p>
                {[
                  ["🌅 Breakfast", todayMenu.breakfast],
                  ["☀️ Lunch", todayMenu.lunch],
                  ["🌙 Dinner", todayMenu.dinner],
                ].map(([label, items]) => (
                  <div key={label} className="mt-2">
                    <p className="text-[10px] font-semibold text-primary">{label}</p>
                    <p className="text-xs text-foreground">{items}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xs font-semibold text-foreground">Weekly Menu</h3>
              {messMenu.map((m) => (
                <div key={m.day} className={`stat-card ${m.day === todayMenu.day ? "ring-1 ring-primary" : ""}`}>
                  <p className="text-xs font-semibold text-foreground mb-1">{m.day}</p>
                  <p className="text-[10px] text-muted-foreground">B: {m.breakfast}</p>
                  <p className="text-[10px] text-muted-foreground">L: {m.lunch}</p>
                  <p className="text-[10px] text-muted-foreground">D: {m.dinner}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "fees" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              {hostelFees.map((fee, i) => (
                <div key={i} className="stat-card flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{fee.label}</p>
                    <p className="text-lg font-bold text-foreground">{fee.amount}</p>
                    {fee.due && <p className="text-[10px] text-muted-foreground">Due: {fee.due}</p>}
                  </div>
                  {fee.status === "paid" ? (
                    <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-success/10 text-success">Paid</span>
                  ) : (
                    <button className="text-[10px] font-semibold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground">
                      Pay Now
                    </button>
                  )}
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "visitors" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <button className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold">
                + Request Visitor Pass
              </button>
              {visitorRequests.map((v, i) => (
                <div key={i} className="stat-card flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{v.name}</p>
                    <p className="text-[10px] text-muted-foreground">{v.date}</p>
                  </div>
                  <span
                    className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                      v.status === "approved"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Hostel;
