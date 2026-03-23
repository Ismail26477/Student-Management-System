import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Language = "en" | "hi";

const translations: Record<string, Record<Language, string>> = {
  // Common
  "app.name": { en: "EduConnect", hi: "एडुकनेक्ट" },
  "good.morning": { en: "Good Morning 👋", hi: "सुप्रभात 👋" },
  "institute": { en: "Institute", hi: "संस्थान" },
  "course": { en: "Course", hi: "पाठ्यक्रम" },

  // Dashboard
  "fees.due": { en: "Fees Due", hi: "शुल्क बकाया" },
  "due": { en: "Due", hi: "अंतिम तिथि" },
  "library.books": { en: "Library Books", hi: "पुस्तकालय पुस्तकें" },
  "overdue": { en: "overdue", hi: "अतिदेय" },
  "quick.actions": { en: "Quick Actions", hi: "त्वरित कार्य" },
  "announcements": { en: "Announcements", hi: "घोषणाएँ" },
  "view.all": { en: "View All", hi: "सभी देखें" },

  // Quick Action Labels
  "pay.fees": { en: "Pay Fees", hi: "शुल्क भुगतान" },
  "library": { en: "Library", hi: "पुस्तकालय" },
  "documents": { en: "Documents", hi: "दस्तावेज़" },
  "attendance": { en: "Attendance", hi: "उपस्थिति" },
  "timetable": { en: "Timetable", hi: "समय-सारणी" },
  "results": { en: "Results", hi: "परिणाम" },
  "performance": { en: "Performance", hi: "प्रदर्शन" },
  "assignments": { en: "Assignments", hi: "असाइनमेंट" },
  "events": { en: "Events", hi: "कार्यक्रम" },
  "hostel": { en: "Hostel", hi: "छात्रावास" },
  "transport": { en: "Transport", hi: "परिवहन" },
  "scholarships": { en: "Scholarships", hi: "छात्रवृत्ति" },
  "digital.id": { en: "Digital ID", hi: "डिजिटल आईडी" },
  "alerts": { en: "Alerts", hi: "सूचनाएँ" },
  "tracker": { en: "Tracker", hi: "ट्रैकर" },

  // Bottom Tabs
  "home": { en: "Home", hi: "होम" },
  "fees": { en: "Fees", hi: "शुल्क" },
  "docs": { en: "Docs", hi: "दस्तावेज़" },
  "profile": { en: "Profile", hi: "प्रोफ़ाइल" },

  // Profile Page
  "personal.details": { en: "Personal Details", hi: "व्यक्तिगत विवरण" },
  "email": { en: "Email", hi: "ईमेल" },
  "phone": { en: "Phone", hi: "फ़ोन" },
  "dob": { en: "Date of Birth", hi: "जन्म तिथि" },
  "blood.group": { en: "Blood Group", hi: "रक्त समूह" },
  "appearance": { en: "Appearance", hi: "दिखावट" },
  "dark.mode": { en: "Dark mode", hi: "डार्क मोड" },
  "light.mode": { en: "Light mode", hi: "लाइट मोड" },
  "language": { en: "Language", hi: "भाषा" },
  "english": { en: "English", hi: "अंग्रेज़ी" },
  "hindi": { en: "हिंदी", hi: "हिंदी" },
  "edit.profile": { en: "Edit Profile", hi: "प्रोफ़ाइल संपादित करें" },
  "notification.settings": { en: "Notification Settings", hi: "सूचना सेटिंग्स" },
  "privacy.security": { en: "Privacy & Security", hi: "गोपनीयता और सुरक्षा" },
  "help.support": { en: "Help & Support", hi: "सहायता और समर्थन" },
  "sign.out": { en: "Sign Out", hi: "साइन आउट" },

  // Notifications
  "notifications": { en: "Notifications", hi: "सूचनाएँ" },
  "unread": { en: "unread", hi: "अपठित" },
  "all.caught.up": { en: "All caught up!", hi: "सब पढ़ लिया!" },
  "mark.all.read": { en: "Mark all read", hi: "सब पढ़ा हुआ" },
  "clear.all": { en: "Clear all", hi: "सब हटाएँ" },
  "all": { en: "All", hi: "सभी" },
  "no.notifications": { en: "No notifications", hi: "कोई सूचना नहीं" },

  // Performance
  "analytics.insights": { en: "Analytics & insights", hi: "विश्लेषण और अंतर्दृष्टि" },
  "cgpa": { en: "CGPA", hi: "सीजीपीए" },
  "avg.attendance": { en: "Avg Attendance", hi: "औसत उपस्थिति" },
  "avg.marks": { en: "Avg Marks", hi: "औसत अंक" },
  "overview": { en: "Overview", hi: "अवलोकन" },
  "subjects": { en: "Subjects", hi: "विषय" },
  "trends": { en: "Trends", hi: "रुझान" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem("app-language") as Language) || "en";
  });

  const handleSetLanguage = useCallback((lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("app-language", lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    handleSetLanguage(language === "en" ? "hi" : "en");
  }, [language, handleSetLanguage]);

  const t = useCallback(
    (key: string): string => {
      return translations[key]?.[language] ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
