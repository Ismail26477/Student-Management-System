import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { toast } from "sonner";

export type NotificationType = "fee" | "result" | "announcement" | "library" | "attendance";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  read: boolean;
  createdAt: Date;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (n: Omit<Notification, "id" | "read" | "createdAt">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const initialNotifications: Notification[] = [
  { id: "1", type: "fee", title: "Fee Payment Reminder", description: "₹25,000 due on Mar 15, 2026. Avoid late charges!", time: "2h ago", read: false, createdAt: new Date(Date.now() - 2 * 3600000) },
  { id: "2", type: "library", title: "Book Overdue", description: "Data Structures & Algorithms is overdue by 3 days", time: "5h ago", read: false, createdAt: new Date(Date.now() - 5 * 3600000) },
  { id: "3", type: "announcement", title: "Mid-Term Exam Schedule Released", description: "Check your timetable for mid-term exam dates", time: "1d ago", read: false, createdAt: new Date(Date.now() - 86400000) },
  { id: "4", type: "result", title: "Semester 3 Results Published", description: "Your results are now available. CGPA: 8.1", time: "3d ago", read: true, createdAt: new Date(Date.now() - 3 * 86400000) },
  { id: "5", type: "announcement", title: "Sports Day Registration Open", description: "Register before Feb 20, 2026 to participate", time: "5d ago", read: true, createdAt: new Date(Date.now() - 5 * 86400000) },
  { id: "6", type: "fee", title: "Hostel Fee Due", description: "₹15,000 hostel fee due by Mar 20, 2026", time: "6d ago", read: true, createdAt: new Date(Date.now() - 6 * 86400000) },
  { id: "7", type: "attendance", title: "Low Attendance Warning", description: "Your Physics attendance is 72%. Minimum 75% required.", time: "1w ago", read: true, createdAt: new Date(Date.now() - 7 * 86400000) },
  { id: "8", type: "result", title: "Assignment Graded", description: "DBMS Assignment 3 scored 18/20", time: "1w ago", read: true, createdAt: new Date(Date.now() - 8 * 86400000) },
];

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addNotification = useCallback((n: Omit<Notification, "id" | "read" | "createdAt">) => {
    const newNotif: Notification = {
      ...n,
      id: crypto.randomUUID(),
      read: false,
      createdAt: new Date(),
    };
    setNotifications((prev) => [newNotif, ...prev]);
    toast(n.title, { description: n.description, duration: 4000 });
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  // Simulate a new notification after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      addNotification({
        type: "announcement",
        title: "Library Extended Hours",
        description: "Library will remain open till 10 PM during exam week",
        time: "Just now",
      });
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
};
