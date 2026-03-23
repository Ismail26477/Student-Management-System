import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, CheckCircle2, XCircle, Loader2, Navigation } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const CAMPUS = { lat: 28.6139, lng: 77.209, radius: 500 };

interface SubjectSlot {
  id: string;
  subject: string;
  time: string;
  startHour: number;
  startMin: number;
  endHour: number;
  endMin: number;
  room: string;
}

const todaySchedule: SubjectSlot[] = [
  { id: "1", subject: "Mathematics", time: "9:00 – 9:50 AM", startHour: 9, startMin: 0, endHour: 9, endMin: 50, room: "Room 301" },
  { id: "2", subject: "Physics", time: "10:00 – 10:50 AM", startHour: 10, startMin: 0, endHour: 10, endMin: 50, room: "Room 205" },
  { id: "3", subject: "DSA", time: "11:00 – 11:50 AM", startHour: 11, startMin: 0, endHour: 11, endMin: 50, room: "Lab 4" },
  { id: "4", subject: "DBMS", time: "12:00 – 12:50 PM", startHour: 12, startMin: 0, endHour: 12, endMin: 50, room: "Room 102" },
  { id: "5", subject: "English", time: "2:00 – 2:50 PM", startHour: 14, startMin: 0, endHour: 14, endMin: 50, room: "Room 108" },
  { id: "6", subject: "OS", time: "3:00 – 3:50 PM", startHour: 15, startMin: 0, endHour: 15, endMin: 50, room: "Lab 2" },
];

const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

type SlotStatus = "upcoming" | "active" | "missed" | "marked";

const getSlotStatus = (slot: SubjectSlot, markedIds: Set<string>): SlotStatus => {
  if (markedIds.has(slot.id)) return "marked";
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const nowMin = h * 60 + m;
  const startMin = slot.startHour * 60 + slot.startMin;
  const endMin = slot.endHour * 60 + slot.endMin;
  // Allow check-in from 5 min before start to 15 min after start
  if (nowMin >= startMin - 5 && nowMin <= startMin + 15) return "active";
  if (nowMin > startMin + 15 && nowMin <= endMin) return "missed";
  if (nowMin > endMin) return "missed";
  return "upcoming";
};

const statusConfig: Record<SlotStatus, { label: string; color: string; bg: string }> = {
  active: { label: "Check In Now", color: "text-success", bg: "bg-success" },
  marked: { label: "Marked ✓", color: "text-success", bg: "bg-success/10" },
  missed: { label: "Missed", color: "text-destructive", bg: "bg-destructive/10" },
  upcoming: { label: "Upcoming", color: "text-muted-foreground", bg: "bg-muted" },
};

const GPSAttendanceCheckIn = () => {
  const [markedIds, setMarkedIds] = useState<Set<string>>(new Set());
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [verificationResult, setVerificationResult] = useState<{ id: string; success: boolean; message: string } | null>(null);

  const markAttendance = useCallback((slot: SubjectSlot) => {
    setCheckingId(slot.id);
    setVerificationResult(null);

    // Simulate GPS check (in real app, use navigator.geolocation)
    setTimeout(() => {
      // Simulate: 70% chance inside campus for demo
      const simulatedInside = Math.random() > 0.3;
      const simulatedDistance = simulatedInside
        ? Math.floor(Math.random() * 300) + 50
        : Math.floor(Math.random() * 500) + 600;

      if (simulatedInside) {
        setMarkedIds(prev => new Set([...prev, slot.id]));
        setVerificationResult({
          id: slot.id,
          success: true,
          message: `Attendance marked! You're ${simulatedDistance}m from campus center.`,
        });
        toast({
          title: "✅ Attendance Marked",
          description: `${slot.subject} — ${slot.time}`,
        });
      } else {
        setVerificationResult({
          id: slot.id,
          success: false,
          message: `You're ${simulatedDistance}m away — outside the ${CAMPUS.radius}m campus boundary.`,
        });
        toast({
          title: "❌ Location Verification Failed",
          description: "You must be within campus to mark attendance.",
          variant: "destructive",
        });
      }
      setCheckingId(null);
    }, 1800);
  }, []);

  // For demo purposes, allow marking all as active
  const demoMode = true;

  return (
    <div className="space-y-3">
      {/* Info Banner */}
      <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/5 border border-primary/10">
        <Navigation size={16} className="text-primary mt-0.5 shrink-0" />
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          You must be <span className="font-semibold text-foreground">within 500m</span> of campus to mark attendance. Each subject has a <span className="font-semibold text-foreground">15-minute window</span> from class start.
        </p>
      </div>

      {/* Subject List */}
      <div className="space-y-2">
        {todaySchedule.map((slot) => {
          const status = demoMode
            ? (markedIds.has(slot.id) ? "marked" : "active")
            : getSlotStatus(slot, markedIds);
          const config = statusConfig[status];
          const isChecking = checkingId === slot.id;
          const result = verificationResult?.id === slot.id ? verificationResult : null;

          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="stat-card !p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-foreground truncate">{slot.subject}</h4>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                      {config.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock size={11} /> {slot.time}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPin size={11} /> {slot.room}
                    </span>
                  </div>
                </div>

                {status === "active" && (
                  <button
                    onClick={() => markAttendance(slot)}
                    disabled={isChecking}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-success text-success-foreground text-xs font-semibold transition hover:bg-success/90 disabled:opacity-60"
                  >
                    {isChecking ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <MapPin size={14} />
                        Check In
                      </>
                    )}
                  </button>
                )}

                {status === "marked" && (
                  <CheckCircle2 size={22} className="text-success shrink-0" />
                )}

                {status === "missed" && (
                  <XCircle size={22} className="text-destructive/50 shrink-0" />
                )}
              </div>

              {/* Verification Result */}
              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`mt-2 p-2 rounded-lg text-[11px] flex items-center gap-1.5 ${
                      result.success
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {result.success ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                    {result.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-card border border-border">
        <div className="text-center flex-1">
          <p className="text-base font-bold text-success">{markedIds.size}</p>
          <p className="text-[10px] text-muted-foreground">Checked In</p>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="text-center flex-1">
          <p className="text-base font-bold text-foreground">{todaySchedule.length}</p>
          <p className="text-[10px] text-muted-foreground">Total Classes</p>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="text-center flex-1">
          <p className="text-base font-bold text-primary">
            {todaySchedule.length > 0 ? Math.round((markedIds.size / todaySchedule.length) * 100) : 0}%
          </p>
          <p className="text-[10px] text-muted-foreground">Today</p>
        </div>
      </div>
    </div>
  );
};

export default GPSAttendanceCheckIn;
