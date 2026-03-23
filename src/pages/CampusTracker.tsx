import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Shield, ShieldAlert, ShieldCheck, Clock, AlertTriangle, X, Navigation, Wifi, WifiOff } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Simulated campus boundary (center + radius in meters)
const CAMPUS = { lat: 28.6139, lng: 77.209, radius: 500, name: "ABC Institute of Technology" };

type LocationStatus = "inside" | "outside" | "unknown";

interface LocationLog {
  time: string;
  status: LocationStatus;
  message: string;
}

const CampusTracker = () => {
  const [status, setStatus] = useState<LocationStatus>("unknown");
  const [showAlert, setShowAlert] = useState(false);
  const [tracking, setTracking] = useState(true);
  const [distance, setDistance] = useState<number | null>(null);
  const [logs, setLogs] = useState<LocationLog[]>([
    { time: "08:15 AM", status: "inside", message: "Entered campus premises" },
    { time: "12:30 PM", status: "inside", message: "Inside campus — Library block" },
    { time: "01:45 PM", status: "outside", message: "Left campus boundary" },
    { time: "02:20 PM", status: "inside", message: "Re-entered campus" },
  ]);
  const [lastChecked, setLastChecked] = useState("Just now");

  // Haversine distance formula
  const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const checkLocation = useCallback(() => {
    if (!tracking) return;

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const dist = getDistance(pos.coords.latitude, pos.coords.longitude, CAMPUS.lat, CAMPUS.lng);
          setDistance(Math.round(dist));
          const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
          setLastChecked(now);

          if (dist > CAMPUS.radius) {
            if (status !== "outside") {
              setStatus("outside");
              setShowAlert(true);
              setLogs(prev => [{ time: now, status: "outside", message: "Left campus boundary" }, ...prev]);
            }
          } else {
            if (status === "outside") {
              setLogs(prev => [{ time: now, status: "inside", message: "Re-entered campus" }, ...prev]);
            }
            setStatus("inside");
          }
        },
        () => {
          // If geolocation fails, simulate for demo
          simulateLocation();
        },
        { enableHighAccuracy: true }
      );
    } else {
      simulateLocation();
    }
  }, [tracking, status]);

  const simulateLocation = () => {
    // Demo simulation — toggles between inside/outside
    const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setLastChecked(now);
    const simDist = Math.random() > 0.7 ? 650 : 200;
    setDistance(simDist);
    if (simDist > CAMPUS.radius) {
      setStatus(prev => {
        // Only show alert on transition from non-outside → outside
        if (prev !== "outside") {
          setShowAlert(true);
        }
        return "outside";
      });
      setLogs(prev => [{ time: now, status: "outside", message: "Left campus boundary (simulated)" }, ...prev]);
    } else {
      if (status === "outside") {
        setLogs(prev => [{ time: now, status: "inside", message: "Re-entered campus (simulated)" }, ...prev]);
      } else {
        setLogs(prev => [{ time: now, status: "inside", message: "Inside campus (simulated)" }, ...prev]);
      }
      setStatus("inside");
    }
  };

  useEffect(() => {
    checkLocation();
    const interval = setInterval(checkLocation, 30000); // check every 30s
    return () => clearInterval(interval);
  }, [checkLocation]);

  const statusConfig = {
    inside: {
      icon: ShieldCheck,
      label: "Inside Campus",
      color: "text-success",
      bg: "bg-success/10",
      border: "border-success/30",
      desc: "You are within the campus boundary",
    },
    outside: {
      icon: ShieldAlert,
      label: "Outside Campus",
      color: "text-destructive",
      bg: "bg-destructive/10",
      border: "border-destructive/30",
      desc: "You have left the campus premises",
    },
    unknown: {
      icon: Shield,
      label: "Checking Location…",
      color: "text-muted-foreground",
      bg: "bg-muted/50",
      border: "border-border",
      desc: "Detecting your current location",
    },
  };

  const current = statusConfig[status];
  const StatusIcon = current.icon;

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Campus Tracker" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Live Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`stat-card border-2 ${current.border} text-center py-6 space-y-3`}
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`mx-auto w-16 h-16 rounded-full ${current.bg} flex items-center justify-center`}
            >
              <StatusIcon size={32} className={current.color} />
            </motion.div>
            <div>
              <h2 className={`text-lg font-bold ${current.color}`}>{current.label}</h2>
              <p className="text-xs text-muted-foreground">{current.desc}</p>
            </div>
            {distance !== null && (
              <p className="text-xs text-muted-foreground">
                <Navigation size={10} className="inline mr-1" />
                {distance}m from campus center • Boundary: {CAMPUS.radius}m
              </p>
            )}
            <p className="text-[10px] text-muted-foreground">Last checked: {lastChecked}</p>
          </motion.div>

          {/* Tracking Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="stat-card flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              {tracking ? <Wifi size={16} className="text-primary" /> : <WifiOff size={16} className="text-muted-foreground" />}
              <div>
                <p className="text-sm font-medium text-foreground">Live Tracking</p>
                <p className="text-[10px] text-muted-foreground">Auto-check every 30 seconds</p>
              </div>
            </div>
            <button
              onClick={() => setTracking(!tracking)}
              className={`rounded-full relative transition-colors ${tracking ? "bg-primary" : "bg-muted"}`}
              style={{ width: 40, height: 22 }}
            >
              <span
                className={`absolute top-0.5 rounded-full bg-white shadow transition-transform ${tracking ? "translate-x-5" : "translate-x-0.5"}`}
                style={{ width: 18, height: 18 }}
              />
            </button>
          </motion.div>

          {/* Manual Check */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <button
              onClick={checkLocation}
              className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium active:scale-[0.98] transition"
            >
              <MapPin size={14} className="inline mr-1.5" /> Check Location Now
            </button>
          </motion.div>

          {/* Activity Log */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="text-sm font-semibold text-foreground mb-2">Activity Log</h2>
            <div className="stat-card space-y-0">
              {logs.slice(0, 10).map((log, i) => (
                <div key={i} className="flex items-start gap-3 py-2.5 border-b border-border last:border-0">
                  <div className={`mt-0.5 p-1.5 rounded-full ${log.status === "outside" ? "bg-destructive/10" : "bg-success/10"}`}>
                    {log.status === "outside" ? (
                      <AlertTriangle size={12} className="text-destructive" />
                    ) : (
                      <ShieldCheck size={12} className="text-success" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{log.message}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock size={10} /> {log.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Outside Campus Alert Dialog */}
        <Dialog open={showAlert} onOpenChange={setShowAlert}>
          <DialogContent className="max-w-[320px] rounded-2xl">
            <DialogHeader className="items-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-2"
              >
                <ShieldAlert size={32} className="text-destructive" />
              </motion.div>
              <DialogTitle className="text-destructive">Campus Boundary Alert!</DialogTitle>
              <DialogDescription className="text-xs">
                You have left the campus premises. This activity has been logged and the administration has been notified.
              </DialogDescription>
            </DialogHeader>
            <div className="bg-destructive/5 rounded-xl p-3 space-y-1.5 text-xs text-foreground">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Distance</span>
                <span className="font-medium">{distance}m from campus</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium">{lastChecked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-destructive">Outside Boundary</span>
              </div>
            </div>
            <button
              onClick={() => setShowAlert(false)}
              className="w-full py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-medium active:scale-[0.98] transition"
            >
              I Understand
            </button>
          </DialogContent>
        </Dialog>

        <BottomTabs />
      </div>
    </div>
  );
};

export default CampusTracker;
