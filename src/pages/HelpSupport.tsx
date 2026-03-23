import { motion } from "framer-motion";
import { HelpCircle, MessageCircle, Mail, Phone, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const faqs = [
  { q: "How do I reset my password?", a: "Go to Profile → Privacy & Security → Change Password. You can also use 'Forgot Password' on the login page." },
  { q: "How to pay fees online?", a: "Navigate to Pay Fees from Dashboard or bottom tabs. Select the fee item and proceed with UPI/Card payment." },
  { q: "How do I view my attendance?", a: "Go to Dashboard → Attendance. You can see a monthly calendar view and overall percentage." },
  { q: "How to download documents?", a: "Go to Documents section, select the document you need and tap the download button." },
  { q: "Who do I contact for hostel issues?", a: "Use the Hostel section to raise a visitor request or contact the warden directly through the Chat feature." },
  { q: "How do I apply for scholarships?", a: "Go to Scholarships from Dashboard, browse available scholarships, check eligibility, and click Apply Now." },
];

const contactOptions = [
  { icon: Mail, label: "Email Support", value: "support@educonnect.com", color: "bg-primary/10 text-primary" },
  { icon: Phone, label: "Helpline", value: "+91 1800-123-4567", color: "bg-success/10 text-success" },
  { icon: MessageCircle, label: "Live Chat", value: "Available 9 AM - 6 PM", color: "bg-accent/10 text-accent" },
];

const HelpSupport = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Help & Support" showBack />
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Contact */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground">Contact Us</h2>
            {contactOptions.map((c, i) => (
              <div key={i} className="stat-card flex items-center gap-3">
                <div className={`p-2 rounded-lg ${c.color}`}>
                  <c.icon size={16} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{c.label}</p>
                  <p className="text-xs text-muted-foreground">{c.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* FAQs */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-sm font-semibold text-foreground mb-2">Frequently Asked Questions</h2>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div key={i} className="stat-card">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between"
                  >
                    <p className="text-sm font-medium text-foreground text-left flex-1">{faq.q}</p>
                    {openFaq === i ? <ChevronUp size={14} className="text-muted-foreground" /> : <ChevronDown size={14} className="text-muted-foreground" />}
                  </button>
                  {openFaq === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Report */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="stat-card">
            <div className="flex items-center gap-2 mb-2">
              <FileText size={16} className="text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Report an Issue</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Facing a problem? Let us know and we'll get back to you.</p>
            <button className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold">
              Submit a Ticket
            </button>
          </motion.div>
        </div>
        <BottomTabs />
      </div>
    </div>
  );
};

export default HelpSupport;
