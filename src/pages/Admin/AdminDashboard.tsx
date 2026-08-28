import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────

type AppStatus = "upcoming" | "in-progress" | "done" | "no-show";
type Tab = "overview" | "appointments" | "barbers" | "schedule";

interface Appointment {
  id: string;
  client: string;
  phone: string;
  service: string;
  barber: string;
  date: string;
  time: string;
  status: AppStatus;
}

interface Barber {
  id: string;
  name: string;
  email: string;
  phone: string;
  speciality: string;
  active: boolean;
  since: string;
}

interface DaySchedule {
  open: boolean;
  from: string;
  to: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: "1", client: "Marcus D.", phone: "+1 555 001", service: "Skin Fade", barber: "James R.", date: "2026-08-29", time: "9:00 AM", status: "done" },
  { id: "2", client: "Tyler W.", phone: "+1 555 002", service: "Cut & Beard Combo", barber: "Marcus T.", date: "2026-08-29", time: "10:00 AM", status: "done" },
  { id: "3", client: "Jordan K.", phone: "+1 555 003", service: "Classic Cut", barber: "James R.", date: "2026-08-29", time: "11:00 AM", status: "in-progress" },
  { id: "4", client: "Devon A.", phone: "+1 555 004", service: "Hot Towel Shave", barber: "Leo V.", date: "2026-08-29", time: "12:00 PM", status: "upcoming" },
  { id: "5", client: "Chris B.", phone: "+1 555 005", service: "Beard Sculpt", barber: "Marcus T.", date: "2026-08-29", time: "1:30 PM", status: "upcoming" },
  { id: "6", client: "Noah L.", phone: "+1 555 006", service: "Classic Cut", barber: "Leo V.", date: "2026-08-30", time: "9:00 AM", status: "upcoming" },
  { id: "7", client: "Elijah M.", phone: "+1 555 007", service: "Cut & Beard Combo", barber: "James R.", date: "2026-08-30", time: "10:30 AM", status: "upcoming" },
  { id: "8", client: "Sam T.", phone: "+1 555 008", service: "Kids Cut", barber: "Marcus T.", date: "2026-08-30", time: "2:00 PM", status: "upcoming" },
];

const INITIAL_BARBERS: Barber[] = [
  { id: "1", name: "James R.", email: "james@romje.com", phone: "+1 555 100", speciality: "Fades & Tapers", active: true, since: "2018" },
  { id: "2", name: "Marcus T.", email: "marcus@romje.com", phone: "+1 555 101", speciality: "Beards & Straight Shave", active: true, since: "2019" },
  { id: "3", name: "Leo V.", email: "leo@romje.com", phone: "+1 555 102", speciality: "Classic Cuts", active: true, since: "2021" },
  { id: "4", name: "Kevin S.", email: "kevin@romje.com", phone: "+1 555 103", speciality: "Kids & Creative Cuts", active: false, since: "2023" },
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const INITIAL_SCHEDULE: Record<string, DaySchedule> = {
  Monday: { open: true, from: "09:00", to: "20:00" },
  Tuesday: { open: true, from: "09:00", to: "20:00" },
  Wednesday: { open: true, from: "09:00", to: "20:00" },
  Thursday: { open: true, from: "09:00", to: "20:00" },
  Friday: { open: true, from: "09:00", to: "20:00" },
  Saturday: { open: true, from: "08:00", to: "19:00" },
  Sunday: { open: false, from: "10:00", to: "16:00" },
};

const STATUS_STYLE: Record<AppStatus, string> = {
  upcoming: "bg-zinc-800 text-zinc-300 border-zinc-700",
  "in-progress": "bg-amber-400/15 text-amber-400 border-amber-400/30",
  done: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "no-show": "bg-red-500/10 text-red-400 border-red-500/20",
};

const STATUS_DOT: Record<AppStatus, string> = {
  upcoming: "bg-zinc-500",
  "in-progress": "bg-amber-400 animate-pulse",
  done: "bg-emerald-400",
  "no-show": "bg-red-400",
};

const STATUS_LABEL: Record<AppStatus, string> = {
  upcoming: "Upcoming",
  "in-progress": "In Chair",
  done: "Done",
  "no-show": "No Show",
};

const TIME_SLOTS = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ value, label, sub, accent = false }: { value: string | number; label: string; sub?: string; accent?: boolean }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
      <div className={`text-3xl font-black ${accent ? "text-amber-400" : "text-white"}`}>{value}</div>
      <div className="text-sm font-semibold text-white mt-1">{label}</div>
      {sub && <div className="text-xs text-zinc-500 mt-0.5">{sub}</div>}
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <h2 className="text-lg font-black">{title}</h2>
      {action}
    </div>
  );
}

const inputCls = "bg-zinc-800/60 border border-zinc-700 focus:border-amber-400 focus:outline-none text-white placeholder:text-zinc-600 rounded-xl px-4 py-3 text-sm transition-colors w-full";
const labelCls = "text-xs font-bold text-zinc-400 uppercase tracking-widest";

// ─── Register barber form schema ──────────────────────────────────────────────

const barberSchema = Yup.object({
  name: Yup.string().min(2).required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^\+?[0-9\s\-().]{7,15}$/, "Invalid phone")
    .required("Phone is required"),
  speciality: Yup.string().required("Speciality is required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
});

// ─── Main component ───────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("overview");

  // Appointments state
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [editingAppt, setEditingAppt] = useState<string | null>(null);
  const [editTime, setEditTime] = useState("");
  const [editDate, setEditDate] = useState("");
  const [apptFilter, setApptFilter] = useState<AppStatus | "all">("all");

  // Barbers state
  const [barbers, setBarbers] = useState<Barber[]>(INITIAL_BARBERS);
  const [showRegister, setShowRegister] = useState(false);
  const [editingBarber, setEditingBarber] = useState<Barber | null>(null);

  // Schedule state
  const [schedule, setSchedule] = useState<Record<string, DaySchedule>>(INITIAL_SCHEDULE);
  const [scheduleSaved, setScheduleSaved] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter((a) => a.date === today);

  // ── Appointment actions ───────────────────────────────────────────────────

  const openEditAppt = (a: Appointment) => {
    setEditingAppt(a.id);
    setEditTime(a.time);
    setEditDate(a.date);
  };

  const saveApptTime = () => {
    setAppointments((prev) => prev.map((a) => (a.id === editingAppt ? { ...a, time: editTime, date: editDate } : a)));
    setEditingAppt(null);
  };

  const cancelAppt = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  // ── Barber actions ─────────────────────────────────────────────────────────

  const toggleBarberActive = (id: string) => {
    setBarbers((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));
  };

  const saveBarberEdit = () => {
    if (!editingBarber) return;
    setBarbers((prev) => prev.map((b) => (b.id === editingBarber.id ? editingBarber : b)));
    setEditingBarber(null);
  };

  // ── Register barber form ───────────────────────────────────────────────────

  const registerForm = useFormik({
    initialValues: { name: "", email: "", phone: "", speciality: "", password: "" },
    validationSchema: barberSchema,
    onSubmit: (values, helpers) => {
      const newBarber: Barber = {
        id: Date.now().toString(),
        name: values.name,
        email: values.email,
        phone: values.phone,
        speciality: values.speciality,
        active: true,
        since: new Date().getFullYear().toString(),
      };
      setBarbers((prev) => [...prev, newBarber]);
      helpers.resetForm();
      setShowRegister(false);
    },
  });

  // ── Schedule actions ───────────────────────────────────────────────────────

  const toggleDay = (day: string) => {
    setSchedule((prev) => ({ ...prev, [day]: { ...prev[day], open: !prev[day].open } }));
    setScheduleSaved(false);
  };

  const updateHour = (day: string, field: "from" | "to", val: string) => {
    setSchedule((prev) => ({ ...prev, [day]: { ...prev[day], [field]: val } }));
    setScheduleSaved(false);
  };

  const saveSchedule = () => setScheduleSaved(true);

  // ─────────────────────────────────────────────────────────────────────────────

  const TABS: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "barbers", label: "Barbers", icon: "✂️" },
    { id: "schedule", label: "Schedule", icon: "🕐" },
  ];

  const filteredAppts = apptFilter === "all" ? appointments : appointments.filter((a) => a.status === apptFilter);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* ── TOPBAR ── */}
      <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <span className="text-amber-400 font-black tracking-widest text-sm uppercase">💈 ROMJE Admin</span>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <div className="w-7 h-7 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center">A</div>
              <span className="text-zinc-300 font-semibold">Admin</span>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="text-xs text-zinc-500 hover:text-red-400 border border-zinc-800 hover:border-red-500/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Tab bar */}
        <div className="max-w-6xl mx-auto px-5 flex gap-1 overflow-x-auto pb-0 scrollbar-none">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                tab === t.id ? "border-amber-400 text-amber-400" : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-8">
        {/* ════════════ OVERVIEW ════════════ */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div>
              <p className="text-zinc-500 text-sm">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</p>
              <h1 className="text-2xl font-black mt-0.5">Dashboard</h1>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard value={todayAppts.length} label="Today's Bookings" sub="Total scheduled" accent />
              <StatCard value={todayAppts.filter((a) => a.status === "done").length} label="Completed" sub="Today" />
              <StatCard value={barbers.filter((b) => b.active).length} label="Active Barbers" sub={`${barbers.length} total`} />
              <StatCard value={appointments.filter((a) => a.status === "upcoming").length} label="Upcoming" sub="All dates" />
            </div>

            {/* Today's schedule at a glance */}
            <div>
              <SectionHeader title="Today's Appointments" />
              {todayAppts.length === 0 ? (
                <p className="text-zinc-600 text-sm">No appointments today.</p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {todayAppts.map((a) => (
                    <div key={a.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-400 font-black text-sm shrink-0">{a.client[0]}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{a.client}</div>
                        <div className="text-zinc-500 text-xs">
                          {a.service} · {a.barber}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-semibold text-zinc-300">{a.time}</div>
                        <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border mt-1 ${STATUS_STYLE[a.status]}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[a.status]}`} />
                          {STATUS_LABEL[a.status]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Barber load today */}
            <div>
              <SectionHeader title="Barber Load Today" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {barbers
                  .filter((b) => b.active)
                  .map((b) => {
                    const count = todayAppts.filter((a) => a.barber === b.name).length;
                    const done = todayAppts.filter((a) => a.barber === b.name && a.status === "done").length;
                    return (
                      <div key={b.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-400 font-black text-xs flex items-center justify-center">{b.name[0]}</div>
                          <div>
                            <div className="text-sm font-bold">{b.name}</div>
                            <div className="text-xs text-zinc-500">{b.speciality}</div>
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-zinc-400">
                          <span>{count} bookings</span>
                          <span className="text-emerald-400">{done} done</span>
                        </div>
                        {count > 0 && (
                          <div className="mt-2 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${Math.round((done / count) * 100)}%` }} />
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* ════════════ APPOINTMENTS ════════════ */}
        {tab === "appointments" && (
          <div className="space-y-6">
            <SectionHeader title={`All Appointments (${appointments.length})`} />

            {/* Filter */}
            <div className="flex gap-2 flex-wrap">
              {(["all", "upcoming", "in-progress", "done", "no-show"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setApptFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border capitalize transition-all cursor-pointer ${
                    apptFilter === f ? "bg-amber-400 border-amber-400 text-black" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600"
                  }`}
                >
                  {f === "all" ? "All" : f === "in-progress" ? "In Chair" : f.charAt(0).toUpperCase() + f.slice(1)}
                  {f !== "all" && <span className={`ml-1.5 ${apptFilter === f ? "text-black/60" : "text-zinc-600"}`}>{appointments.filter((a) => a.status === f).length}</span>}
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
                      <th className="text-left px-5 py-3 font-semibold">Client</th>
                      <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">Service</th>
                      <th className="text-left px-5 py-3 font-semibold hidden sm:table-cell">Barber</th>
                      <th className="text-left px-5 py-3 font-semibold">Date & Time</th>
                      <th className="text-left px-5 py-3 font-semibold">Status</th>
                      <th className="px-5 py-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppts.map((a, i) => (
                      <tr key={a.id} className={`border-b border-zinc-800/50 last:border-0 ${i % 2 === 0 ? "" : "bg-zinc-800/20"}`}>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold">{a.client}</div>
                          <div className="text-zinc-500 text-xs">{a.phone}</div>
                        </td>
                        <td className="px-5 py-3.5 text-zinc-300 hidden md:table-cell">{a.service}</td>
                        <td className="px-5 py-3.5 text-zinc-300 hidden sm:table-cell">{a.barber}</td>
                        <td className="px-5 py-3.5">
                          {editingAppt === a.id ? (
                            <div className="flex flex-col gap-2 min-w-[160px]">
                              <input
                                type="date"
                                value={editDate}
                                min={today}
                                onChange={(e) => setEditDate(e.target.value)}
                                className="bg-zinc-800 border border-zinc-700 focus:border-amber-400 focus:outline-none text-white rounded-lg px-2 py-1 text-xs [color-scheme:dark]"
                              />
                              <select
                                value={editTime}
                                onChange={(e) => setEditTime(e.target.value)}
                                className="bg-zinc-800 border border-zinc-700 focus:border-amber-400 focus:outline-none text-white rounded-lg px-2 py-1 text-xs"
                              >
                                {TIME_SLOTS.map((t) => (
                                  <option key={t}>{t}</option>
                                ))}
                              </select>
                              <div className="flex gap-1.5">
                                <button onClick={saveApptTime} className="flex-1 bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold py-1 rounded-lg cursor-pointer">
                                  Save
                                </button>
                                <button onClick={() => setEditingAppt(null)} className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs py-1 rounded-lg cursor-pointer">
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <div className="font-medium text-xs">{a.date}</div>
                              <div className="text-zinc-400 text-xs">{a.time}</div>
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLE[a.status]}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[a.status]}`} />
                            {STATUS_LABEL[a.status]}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2 justify-end">
                            {editingAppt !== a.id && (
                              <button
                                onClick={() => openEditAppt(a)}
                                className="text-xs text-zinc-500 hover:text-amber-400 transition-colors cursor-pointer border border-zinc-800 hover:border-amber-400/40 px-2.5 py-1 rounded-lg"
                              >
                                Edit time
                              </button>
                            )}
                            <button onClick={() => cancelAppt(a.id)} className="text-xs text-zinc-600 hover:text-red-400 transition-colors cursor-pointer">
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredAppts.length === 0 && (
                  <div className="text-center py-12 text-zinc-600">
                    <div className="text-3xl mb-2">📅</div>
                    <p className="text-sm">No appointments found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ════════════ BARBERS ════════════ */}
        {tab === "barbers" && (
          <div className="space-y-6">
            <SectionHeader
              title={`Barbers (${barbers.length})`}
              action={
                <button
                  onClick={() => {
                    setShowRegister(true);
                    setEditingBarber(null);
                  }}
                  className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold px-4 py-2 rounded-full transition-all cursor-pointer"
                >
                  + Register Barber
                </button>
              }
            />

            {/* Barber cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {barbers.map((b) => (
                <div key={b.id} className={`bg-zinc-900 border rounded-2xl p-5 transition-all ${b.active ? "border-zinc-800" : "border-zinc-800 opacity-60"}`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center font-black text-sm ${b.active ? "bg-amber-400 text-black" : "bg-zinc-700 text-zinc-400"}`}>
                        {b.name[0]}
                      </div>
                      <div>
                        <div className="font-bold">{b.name}</div>
                        <div className="text-zinc-500 text-xs">{b.speciality}</div>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border ${b.active ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-zinc-700 bg-zinc-800 text-zinc-500"}`}
                    >
                      {b.active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-zinc-400 mb-4">
                    <div className="flex gap-2">
                      <span className="text-zinc-600 w-14">Email</span>
                      <span>{b.email}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-zinc-600 w-14">Phone</span>
                      <span>{b.phone}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-zinc-600 w-14">Since</span>
                      <span>{b.since}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-zinc-800">
                    <button
                      onClick={() => setEditingBarber({ ...b })}
                      className="flex-1 text-xs font-bold border border-zinc-700 hover:border-amber-400/40 hover:text-amber-400 py-2 rounded-xl transition-all cursor-pointer text-zinc-300"
                    >
                      Edit Info
                    </button>
                    <button
                      onClick={() => toggleBarberActive(b.id)}
                      className={`flex-1 text-xs font-bold py-2 rounded-xl transition-all cursor-pointer ${
                        b.active ? "border border-red-500/20 text-red-400 hover:bg-red-500/10" : "border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10"
                      }`}
                    >
                      {b.active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════ SCHEDULE ════════════ */}
        {tab === "schedule" && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h1 className="text-2xl font-black">Opening Hours</h1>
              <p className="text-zinc-500 text-sm mt-1">Set which days the shop is open and the hours for each day.</p>
            </div>

            <div className="space-y-3">
              {DAYS.map((day) => {
                const d = schedule[day];
                return (
                  <div key={day} className={`bg-zinc-900 border rounded-2xl px-5 py-4 transition-all ${d.open ? "border-zinc-800" : "border-zinc-800/50 opacity-60"}`}>
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      {/* Toggle + day */}
                      <div className="flex items-center gap-4">
                        <button onClick={() => toggleDay(day)} className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${d.open ? "bg-amber-400" : "bg-zinc-700"}`}>
                          <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${d.open ? "translate-x-5" : "translate-x-0"}`} />
                        </button>
                        <span className={`text-sm font-bold w-24 ${d.open ? "text-white" : "text-zinc-500"}`}>{day}</span>
                      </div>

                      {/* Hours */}
                      {d.open ? (
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col gap-1">
                            <span className="text-zinc-600 text-xs uppercase tracking-widest">Open</span>
                            <input
                              type="time"
                              value={d.from}
                              onChange={(e) => updateHour(day, "from", e.target.value)}
                              className="bg-zinc-800 border border-zinc-700 focus:border-amber-400 focus:outline-none text-white rounded-lg px-3 py-1.5 text-sm [color-scheme:dark]"
                            />
                          </div>
                          <span className="text-zinc-600 mt-4">–</span>
                          <div className="flex flex-col gap-1">
                            <span className="text-zinc-600 text-xs uppercase tracking-widest">Close</span>
                            <input
                              type="time"
                              value={d.to}
                              onChange={(e) => updateHour(day, "to", e.target.value)}
                              className="bg-zinc-800 border border-zinc-700 focus:border-amber-400 focus:outline-none text-white rounded-lg px-3 py-1.5 text-sm [color-scheme:dark]"
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-zinc-600 text-sm italic">Closed</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={saveSchedule}
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-black font-bold px-8 py-3 rounded-full text-sm transition-all cursor-pointer flex items-center gap-2"
            >
              {scheduleSaved ? "✓ Saved!" : "Save Schedule"}
            </button>
          </div>
        )}
      </main>

      {/* ════════════ MODAL: Edit Barber ════════════ */}
      {editingBarber && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-5 bg-black/70 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black">Edit Barber</h3>
              <button onClick={() => setEditingBarber(null)} className="text-zinc-500 hover:text-white cursor-pointer text-xl leading-none">
                ✕
              </button>
            </div>
            <div className="space-y-4">
              {(["name", "email", "phone", "speciality"] as const).map((field) => (
                <div key={field} className="flex flex-col gap-1.5">
                  <label className={labelCls}>{field}</label>
                  <input type="text" value={editingBarber[field]} onChange={(e) => setEditingBarber({ ...editingBarber, [field]: e.target.value })} className={inputCls} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={saveBarberEdit} className="flex-1 bg-amber-400 hover:bg-amber-300 text-black font-bold py-3 rounded-full text-sm cursor-pointer">
                Save Changes
              </button>
              <button onClick={() => setEditingBarber(null)} className="flex-1 border border-zinc-700 text-zinc-300 hover:border-zinc-500 py-3 rounded-full text-sm cursor-pointer">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ════════════ MODAL: Register Barber ════════════ */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-5 bg-black/70 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black">Register New Barber</h3>
              <button
                onClick={() => {
                  setShowRegister(false);
                  registerForm.resetForm();
                }}
                className="text-zinc-500 hover:text-white cursor-pointer text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={registerForm.handleSubmit} noValidate className="space-y-4">
              {(["name", "email", "phone", "speciality", "password"] as const).map((field) => (
                <div key={field} className="flex flex-col gap-1.5">
                  <label className={labelCls}>{field === "password" ? "Temporary Password" : field}</label>
                  <input
                    type={field === "password" ? "password" : "text"}
                    placeholder={field === "password" ? "Min 6 characters" : ""}
                    className={`${inputCls} ${registerForm.touched[field] && registerForm.errors[field] ? "border-red-500/60" : ""}`}
                    {...registerForm.getFieldProps(field)}
                  />
                  {registerForm.touched[field] && registerForm.errors[field] && <span className="text-red-400 text-xs">{registerForm.errors[field]}</span>}
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={registerForm.isSubmitting}
                  className="flex-1 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-black font-bold py-3 rounded-full text-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  {registerForm.isSubmitting ? <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : "Register Barber"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowRegister(false);
                    registerForm.resetForm();
                  }}
                  className="flex-1 border border-zinc-700 text-zinc-300 hover:border-zinc-500 py-3 rounded-full text-sm cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
