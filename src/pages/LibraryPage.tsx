import { motion } from "framer-motion";
import { BookOpen, AlertTriangle, Calendar, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const today = new Date(2026, 1, 17); // Feb 17, 2026

const books = [
  { title: "Data Structures & Algorithms", author: "Cormen et al.", borrowed: "Jan 20, 2026", due: "Feb 20, 2026", dueDate: new Date(2026, 1, 20) },
  { title: "Operating System Concepts", author: "Silberschatz", borrowed: "Feb 5, 2026", due: "Mar 5, 2026", dueDate: new Date(2026, 2, 5) },
  { title: "Computer Networks", author: "Tanenbaum", borrowed: "Feb 10, 2026", due: "Mar 10, 2026", dueDate: new Date(2026, 2, 10) },
];

const getDaysInfo = (dueDate: Date) => {
  const diff = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { text: `${Math.abs(diff)} days overdue`, overdue: true };
  if (diff === 0) return { text: "Due today", overdue: false };
  return { text: `${diff} days left`, overdue: false };
};

const LibraryPage = () => {
  const overdueCount = books.filter((b) => getDaysInfo(b.dueDate).overdue).length;

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Library" subtitle="Your borrowed books" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Summary */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-3 gap-2">
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-foreground">{books.length}</p>
              <p className="text-[10px] text-muted-foreground">Borrowed</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-destructive">{overdueCount}</p>
              <p className="text-[10px] text-muted-foreground">Overdue</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-warning">₹50</p>
              <p className="text-[10px] text-muted-foreground">Fines</p>
            </div>
          </motion.div>

          {/* Books */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="text-sm font-semibold text-foreground mb-2.5">Borrowed Books</h3>
            <div className="space-y-2">
              {books.map((book, i) => {
                const info = getDaysInfo(book.dueDate);
                return (
                  <div key={i} className="stat-card">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                        <BookOpen size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{book.title}</p>
                        <p className="text-xs text-muted-foreground">{book.author}</p>
                        <div className="flex flex-col gap-1 mt-2">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar size={11} />
                            <span>Borrowed: {book.borrowed}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock size={11} />
                            <span>Due: {book.due}</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          {info.overdue ? (
                            <span className="badge-destructive flex items-center gap-1 w-fit">
                              <AlertTriangle size={10} /> {info.text}
                            </span>
                          ) : (
                            <span className="badge-info w-fit">{info.text}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default LibraryPage;
