import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Search, MessageCircle, Phone, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const contacts = [
  { name: "Dr. Priya Mehta", role: "HOD — Computer Science", avatar: "PM", online: true, lastMsg: "Sure, I'll share the syllabus.", time: "2m ago" },
  { name: "Prof. Raj Kumar", role: "Data Structures Faculty", avatar: "RK", online: true, lastMsg: "Your assignment has been reviewed.", time: "1h ago" },
  { name: "Ms. Anita Shah", role: "Academic Counselor", avatar: "AS", online: false, lastMsg: "Please visit the office tomorrow.", time: "3h ago" },
  { name: "IT Support", role: "Technical Help Desk", avatar: "IT", online: true, lastMsg: "Your password has been reset.", time: "1d ago" },
  { name: "Library Help", role: "Library Support", avatar: "LH", online: false, lastMsg: "Fine has been waived.", time: "2d ago" },
  { name: "Fee Section", role: "Accounts & Finance", avatar: "FS", online: false, lastMsg: "Receipt sent to your email.", time: "3d ago" },
];

type Message = { text: string; fromMe: boolean; time: string };

const initialMessages: Message[] = [
  { text: "Hello! How can I help you today?", fromMe: false, time: "10:00 AM" },
  { text: "I need my bonafide certificate.", fromMe: true, time: "10:02 AM" },
  { text: "Sure, I'll process it. You can collect it in 2 days.", fromMe: false, time: "10:03 AM" },
];

const Chat = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, fromMe: true, time: "Now" }]);
    setInput("");
  };

  if (activeChat) {
    const contact = contacts.find((c) => c.name === activeChat);
    return (
      <div className="flex min-h-screen justify-center bg-muted/40">
        <div className="mobile-container flex flex-col">
          <div className="page-header flex items-center gap-3">
            <button onClick={() => setActiveChat(null)} className="p-1 rounded-lg hover:bg-white/10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
              {contact?.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{contact?.name}</p>
              <p className="text-[10px] opacity-70">{contact?.online ? "Online" : "Offline"}</p>
            </div>
            <div className="flex gap-1">
              <button className="p-1.5 rounded-lg hover:bg-white/10"><Phone size={15} /></button>
              <button className="p-1.5 rounded-lg hover:bg-white/10"><Mail size={15} /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-muted/20">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.fromMe ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${
                  msg.fromMe
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-card border border-border text-foreground rounded-bl-md"
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.fromMe ? "opacity-70" : "text-muted-foreground"}`}>{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="px-3 py-2 bg-card border-t border-border flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 rounded-xl bg-muted text-sm focus:outline-none"
            />
            <button
              onClick={sendMessage}
              className="p-2 rounded-xl bg-primary text-primary-foreground active:scale-95 transition"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Messages" subtitle="Contact teachers & support" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="space-y-1.5">
            {filtered.map((c, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setActiveChat(c.name)}
                className="stat-card w-full flex items-center gap-3 text-left active:scale-[0.98] transition"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                    {c.avatar}
                  </div>
                  {c.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-card" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                    <span className="text-[10px] text-muted-foreground flex-shrink-0">{c.time}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{c.role}</p>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">{c.lastMsg}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Chat;
