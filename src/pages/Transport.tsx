import { motion } from "framer-motion";
import { Bus, MapPin, Clock, CreditCard, Route } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const myRoute = {
  routeNo: "Route 7",
  busNo: "KA-01-AB-1234",
  driver: "Mr. Ramesh",
  driverContact: "+91 98765 12345",
  passStatus: "Active",
  passExpiry: "Jun 30, 2026",
};

const stops = [
  { name: "Central Bus Stand", time: "7:00 AM", distance: "0 km" },
  { name: "MG Road", time: "7:15 AM", distance: "3 km" },
  { name: "City Mall Junction", time: "7:25 AM", distance: "6 km" },
  { name: "Green Park Colony", time: "7:35 AM", distance: "9 km", isMyStop: true },
  { name: "Tech Park Gate", time: "7:45 AM", distance: "12 km" },
  { name: "ABC Institute", time: "8:00 AM", distance: "15 km" },
];

const passDetails = {
  type: "Semester Pass",
  amount: "₹8,000",
  status: "paid",
  validFrom: "Jan 1, 2026",
  validTo: "Jun 30, 2026",
};

type Tab = "route" | "stops" | "pass";

const Transport = () => {
  const [activeTab, setActiveTab] = useState<Tab>("route");

  const tabs: { key: Tab; label: string; icon: typeof Bus }[] = [
    { key: "route", label: "My Route", icon: Route },
    { key: "stops", label: "Stops", icon: MapPin },
    { key: "pass", label: "Pass", icon: CreditCard },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Transport" subtitle="Bus routes & pass" />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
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

          {activeTab === "route" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div className="stat-card space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <Bus size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">{myRoute.routeNo}</h3>
                </div>
                {[
                  ["Bus No.", myRoute.busNo],
                  ["Driver", myRoute.driver],
                  ["Contact", myRoute.driverContact],
                  ["Pass Status", myRoute.passStatus],
                  ["Pass Expiry", myRoute.passExpiry],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium text-foreground">{v}</span>
                  </div>
                ))}
              </div>

              <div className="stat-card">
                <p className="text-xs text-muted-foreground mb-1">Pickup & Drop</p>
                <p className="text-sm font-semibold text-foreground">Green Park Colony</p>
                <p className="text-xs text-primary font-medium">Pickup: 7:35 AM • Drop: 4:45 PM</p>
              </div>
            </motion.div>
          )}

          {activeTab === "stops" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
              {stops.map((stop, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border-2 ${
                      stop.isMyStop ? "bg-primary border-primary" : "bg-card border-muted-foreground/40"
                    }`} />
                    {i < stops.length - 1 && <div className="w-0.5 h-10 bg-border" />}
                  </div>
                  <div className={`stat-card flex-1 mb-1 ${stop.isMyStop ? "ring-1 ring-primary" : ""}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-semibold text-foreground">{stop.name}</p>
                        {stop.isMyStop && (
                          <span className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                            Your Stop
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-foreground flex items-center gap-1">
                          <Clock size={10} /> {stop.time}
                        </p>
                        <p className="text-[10px] text-muted-foreground">{stop.distance}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "pass" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div className="stat-card space-y-2">
                <h3 className="text-sm font-semibold text-foreground">Bus Pass Details</h3>
                {[
                  ["Type", passDetails.type],
                  ["Amount", passDetails.amount],
                  ["Valid From", passDetails.validFrom],
                  ["Valid To", passDetails.validTo],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium text-foreground">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-success/10 text-success">Active</span>
                </div>
              </div>
              <button className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold">
                Renew Pass
              </button>
            </motion.div>
          )}
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Transport;
