import { motion } from "framer-motion";
import { Camera, Save } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const EditProfile = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "Arjun Sharma",
    email: "arjun@email.com",
    phone: "+91 98765 43210",
    dob: "2004-03-15",
    bloodGroup: "O+",
    address: "123, Green Park Colony, Bangalore - 560001",
    parentName: "Rajesh Sharma",
    parentPhone: "+91 98765 00000",
  });

  const handleChange = (key: string, value: string) => setForm({ ...form, [key]: value });

  const handleSave = () => {
    toast.success("Profile updated successfully!");
    navigate("/profile");
  };

  const fields = [
    { key: "name", label: "Full Name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "dob", label: "Date of Birth", type: "date" },
    { key: "bloodGroup", label: "Blood Group", type: "text" },
    { key: "address", label: "Address", type: "text" },
    { key: "parentName", label: "Parent/Guardian Name", type: "text" },
    { key: "parentPhone", label: "Parent Phone", type: "tel" },
  ];

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Edit Profile" showBack />
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Avatar */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
            <div className="relative">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                AS
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                <Camera size={14} />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Tap to change photo</p>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card space-y-3">
            {fields.map((f) => (
              <div key={f.key}>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">{f.label}</label>
                <input
                  type={f.type}
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) => handleChange(f.key, e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
            ))}
          </motion.div>

          {/* Save */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <button
              onClick={handleSave}
              className="w-full py-3 rounded-xl text-sm font-semibold text-primary-foreground flex items-center justify-center gap-2 active:scale-[0.98] transition"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Save size={16} />
              Save Changes
            </button>
          </motion.div>
        </div>
        <BottomTabs />
      </div>
    </div>
  );
};

export default EditProfile;
