import { motion } from "framer-motion";
import { Shield, Lock, Eye, Smartphone, Key, ToggleLeft } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const PrivacySecurity = () => {
  const [twoFactor, setTwoFactor] = useState(false);
  const [biometric, setBiometric] = useState(true);
  const [profileVisible, setProfileVisible] = useState(true);
  const [showPhone, setShowPhone] = useState(false);

  const toggleItems = [
    { label: "Two-Factor Authentication", desc: "Add extra security to your account", icon: Key, value: twoFactor, toggle: () => setTwoFactor(!twoFactor) },
    { label: "Biometric Login", desc: "Use fingerprint or face to sign in", icon: Smartphone, value: biometric, toggle: () => setBiometric(!biometric) },
    { label: "Profile Visibility", desc: "Let other students see your profile", icon: Eye, value: profileVisible, toggle: () => setProfileVisible(!profileVisible) },
    { label: "Show Phone Number", desc: "Display your phone on your profile", icon: Lock, value: showPhone, toggle: () => setShowPhone(!showPhone) },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Privacy & Security" showBack />
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="stat-card flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Shield size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Account Security</p>
              <p className="text-xs text-muted-foreground">Manage your security preferences</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card space-y-1">
            {toggleItems.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
                <div className="flex items-center gap-2.5">
                  <item.icon size={16} className="text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
                <button
                  onClick={item.toggle}
                  className={`w-10 h-5.5 rounded-full relative transition-colors ${item.value ? "bg-primary" : "bg-muted"}`}
                  style={{ width: 40, height: 22 }}
                >
                  <span
                    className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${item.value ? "translate-x-5" : "translate-x-0.5"}`}
                    style={{ width: 18, height: 18 }}
                  />
                </button>
              </div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="stat-card space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Account Actions</h3>
            <button className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold">
              Change Password
            </button>
            <button className="w-full py-2.5 rounded-xl border border-border text-xs font-semibold text-foreground">
              View Login Activity
            </button>
            <button className="w-full py-2.5 rounded-xl border border-destructive text-xs font-semibold text-destructive">
              Delete Account
            </button>
          </motion.div>
        </div>
        <BottomTabs />
      </div>
    </div>
  );
};

export default PrivacySecurity;
