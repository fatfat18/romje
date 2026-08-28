import { useState } from "react";
import { useNavigate } from "react-router-dom";

type Status = "upcoming" | "in-progress" | "done" | "no-show";

interface Appointment {
  id: string;
  clientName: string;
  service: string;
  time: string;
  duration: string;
  status: Status;
  notes?: string;
}

const MOCK_BARBER = {
  name: "James R.",
  avatar: "J",
  role: "Senior Barber",
};

const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: "1", clientName: "Marcus D.", service: "Skin Fade", time: "9:00 AM", duration: "45 min", status: "done" },
  { id: "2", clientName: "Tyler W.", service: "Cut & Beard Combo", time: "10:00 AM", duration: "60 min", status: "done" },
  { id: "3", clientName: "Jordan K.", service: "Classic Cut", time: "11:00 AM", duration: "30 min", status: "in-progress" },
  { id: "4", clientName: "Devon A.", service: "Hot Towel Shave", time: "12:00 PM", duration: "45 min", status: "upcoming" },
  { id: "5", clientName: "Chris B.", service: "Beard Sculpt", time: "1:30 PM", duration: "30 min", status: "upcoming" },
  { id: "6", clientName: "Noah L.", service: "Classic Cut", time: "2:30 PM", duration: "30 min", status: "upcoming" },
  { id: "7", clientName: "Elijah M.", service: "Cut & Beard Combo", time: "3:30 PM", duration: "60 min", status: "upcoming", notes: "Wants a low fade, keep top long" },
  { id: "8", clientName: "Sam T.", service: "Kids Cut", time: "5:00 PM", duration: "20 min", status: "upcoming" },
];

const STATUS_META: Record<Status, { label: string; classes: string; dot: string }> = {
  upcoming: { label: "Upcoming", classes: "bg-zinc-800 text-zinc-300 border-zinc-700", dot: "bg-zinc-400" },
  "in-progress": { label: "In Chair", classes: "bg-amber-400/15 text-amber-400 border-amber-400/30", dot: "bg-amber-400 animate-pulse" },
  done: { label: "Done", classes: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", dot: "bg-emerald-400" },
  "no-show": { label: "No Show", classes: "bg-red-500/10 text-red-400 border-red-500/20", dot: "bg-red-400" },
};

const NEXT_STATUS: Partial<Record<Status, Status>> = {
  upcoming: "in-progress",
  "in-progress": "done",
};

const ACTION_LABEL: Partial<Record<Status, string>> = {
  upcoming: "Start",
  "in-progress": "Mark Done",
};

export default function BarberDashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [filter, setFilter] = useState<Status | "all">("all");

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const stats = {
    total: appointments.length,
    done: appointments.filter((a) => a.status === "done").length,
    upcoming: appointments.filter((a) => a.status === "upcoming").length,
    inProgress: appointments.filter((a) => a.status === "in-progress").length,
  };

  const filtered = filter === "all" ? appointments : appointments.filter((a) => a.status === filter);

  const advanceStatus = (id: string) => {
    setAppointments((prev) => prev.map((a) => (a.id === id && NEXT_STATUS[a.status] ? { ...a, status: NEXT_STATUS[a.status]! } : a)));
  };

  const markNoShow = (id: string) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status: "no-show" } : a)));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* ─── TOPBAR ─── */}
      <header className="bg-zinc-900 border-b border-zinc-800 px-5 py-4 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <span className="text-amber-400 font-black tracking-widest text-sm uppercase hidden sm:block">💈 ROMJE</span>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-black font-black text-sm flex items-center justify-center">{MOCK_BARBER.avatar}</div>
            <div className="leading-tight">
              <div className="text-sm font-bold">{MOCK_BARBER.name}</div>
              <div className="text-xs text-zinc-500">{MOCK_BARBER.role}</div>
            </div>
          </div>

          <button
            onClick={() => navigate("/login")}
            className="text-xs text-zinc-500 hover:text-red-400 transition-colors cursor-pointer border border-zinc-800 hover:border-red-500/30 px-3 py-1.5 rounded-lg"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-8 space-y-8">
        {/* ─── GREETING ─── */}
        <div>
          <p className="text-zinc-500 text-sm">{today}</p>
          <h1 className="text-2xl font-black mt-0.5">Hey, {MOCK_BARBER.name.split(" ")[0]} 👋</h1>
          <p className="text-zinc-400 text-sm mt-1">
            You have <span className="text-amber-400 font-semibold">{stats.upcoming} upcoming</span>
            {stats.inProgress > 0 && (
              <>
                {" "}
                and <span className="text-amber-400 font-semibold">1 client in chair</span>
              </>
            )}{" "}
            today.
          </p>
        </div>

        {/* ─── STATS ─── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Today", value: stats.total, color: "text-white" },
            { label: "In Chair", value: stats.inProgress, color: "text-amber-400" },
            { label: "Upcoming", value: stats.upcoming, color: "text-zinc-300" },
            { label: "Completed", value: stats.done, color: "text-emerald-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <div className={`text-3xl font-black ${color}`}>{value}</div>
              <div className="text-zinc-500 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* ─── FILTER TABS ─── */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {(["all", "upcoming", "in-progress", "done", "no-show"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border capitalize transition-all cursor-pointer ${
                filter === f ? "bg-amber-400 border-amber-400 text-black" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600"
              }`}
            >
              {f === "all" ? "All" : f === "in-progress" ? "In Chair" : f.charAt(0).toUpperCase() + f.slice(1)}
              {f !== "all" && <span className={`ml-1.5 ${filter === f ? "text-black/60" : "text-zinc-600"}`}>{appointments.filter((a) => a.status === f).length}</span>}
            </button>
          ))}
        </div>

        {/* ─── APPOINTMENTS ─── */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-zinc-600">
              <div className="text-4xl mb-3">✂️</div>
              <p className="font-semibold">No appointments here</p>
            </div>
          )}

          {filtered.map((appt) => {
            const meta = STATUS_META[appt.status];
            const nextAction = ACTION_LABEL[appt.status];

            return (
              <div
                key={appt.id}
                className={`bg-zinc-900 border rounded-2xl p-5 transition-all ${appt.status === "in-progress" ? "border-amber-400/30 shadow-lg shadow-amber-400/5" : "border-zinc-800"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left */}
                  <div className="flex items-start gap-4 min-w-0">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-400 font-black text-sm shrink-0">{appt.clientName[0]}</div>

                    {/* Info */}
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">{appt.clientName}</div>
                      <div className="text-zinc-400 text-xs mt-0.5">{appt.service}</div>
                      <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                        <span>🕐 {appt.time}</span>
                        <span>⏱ {appt.duration}</span>
                      </div>
                      {appt.notes && <div className="mt-2 text-xs text-zinc-500 bg-zinc-800 rounded-lg px-3 py-1.5 border border-zinc-700 italic">"{appt.notes}"</div>}
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {/* Status badge */}
                    <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${meta.classes}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                      {meta.label}
                    </span>

                    {/* Actions */}
                    {nextAction && (
                      <button
                        onClick={() => advanceStatus(appt.id)}
                        className={`text-xs font-bold px-4 py-1.5 rounded-full transition-all cursor-pointer ${
                          appt.status === "in-progress" ? "bg-emerald-500 hover:bg-emerald-400 text-white" : "bg-amber-400 hover:bg-amber-300 text-black"
                        }`}
                      >
                        {nextAction}
                      </button>
                    )}

                    {appt.status === "upcoming" && (
                      <button onClick={() => markNoShow(appt.id)} className="text-xs text-zinc-600 hover:text-red-400 transition-colors cursor-pointer">
                        No show
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
