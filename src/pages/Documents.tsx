import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Search, FileText, Award, GraduationCap, CreditCard, ShieldCheck, Stamp, ScrollText } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const categories = ["All", "Academic", "Financial", "Identity", "Certificate"];

const docs = [
  { name: "Bonafide Certificate", category: "Certificate", icon: Stamp, date: "Mar 2025" },
  { name: "Fee Receipt — Sem 4", category: "Financial", icon: CreditCard, date: "Feb 2026" },
  { name: "Fee Receipt — Sem 3", category: "Financial", icon: CreditCard, date: "Sep 2025" },
  { name: "Fee Receipt — Sem 2", category: "Financial", icon: CreditCard, date: "Mar 2025" },
  { name: "Fee Receipt — Sem 1", category: "Financial", icon: CreditCard, date: "Sep 2024" },
  { name: "Hostel Fee Receipt — 2025-26", category: "Financial", icon: CreditCard, date: "Aug 2025" },
  { name: "Semester 3 Marksheet", category: "Academic", icon: GraduationCap, date: "Jan 2026" },
  { name: "Semester 2 Marksheet", category: "Academic", icon: GraduationCap, date: "Jul 2025" },
  { name: "Semester 1 Marksheet", category: "Academic", icon: GraduationCap, date: "Jan 2025" },
  { name: "Student ID Card", category: "Identity", icon: Award, date: "Aug 2024" },
  { name: "Admission Letter", category: "Certificate", icon: ScrollText, date: "Jul 2024" },
  { name: "Migration Certificate", category: "Certificate", icon: FileText, date: "Jun 2024" },
  { name: "Character Certificate", category: "Certificate", icon: ShieldCheck, date: "Jun 2024" },
  { name: "Transfer Certificate", category: "Certificate", icon: FileText, date: "Jun 2024" },
  { name: "Anti-Ragging Undertaking", category: "Certificate", icon: ScrollText, date: "Aug 2024" },
  { name: "Library Card", category: "Identity", icon: Award, date: "Aug 2024" },
];

const Documents = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = docs.filter((d) => {
    const matchCat = activeCategory === "All" || d.category === activeCategory;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Documents" subtitle="Download your documents" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`badge-pill whitespace-nowrap transition ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Documents list */}
          <div className="space-y-2">
            {filtered.map((doc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="stat-card flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <doc.icon size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.category} · {doc.date}</p>
                  </div>
                </div>
                <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition">
                  <Download size={16} />
                </button>
              </motion.div>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">No documents found</p>
            )}
          </div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Documents;
