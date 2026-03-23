import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admissions from "./pages/Admissions";
import Fees from "./pages/Fees";
import LibraryPage from "./pages/LibraryPage";
import Documents from "./pages/Documents";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Notifications from "./pages/Notifications";
import NotificationSettings from "./pages/NotificationSettings";
import Attendance from "./pages/Attendance";
import Timetable from "./pages/Timetable";
import ExamResults from "./pages/ExamResults";
import Chat from "./pages/Chat";
import Assignments from "./pages/Assignments";
import Events from "./pages/Events";
import Hostel from "./pages/Hostel";
import Transport from "./pages/Transport";
import Scholarships from "./pages/Scholarships";
import DigitalID from "./pages/DigitalID";
import Announcements from "./pages/Announcements";
import PrivacySecurity from "./pages/PrivacySecurity";
import HelpSupport from "./pages/HelpSupport";
import CampusTracker from "./pages/CampusTracker";
import Performance from "./pages/Performance";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
      <NotificationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/notification-settings" element={<NotificationSettings />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/results" element={<ExamResults />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/events" element={<Events />} />
          <Route path="/hostel" element={<Hostel />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/digital-id" element={<DigitalID />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/privacy-security" element={<PrivacySecurity />} />
          <Route path="/help-support" element={<HelpSupport />} />
          <Route path="/campus-tracker" element={<CampusTracker />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </NotificationProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
