import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const services = [
  { id: "classic-cut", label: "Classic Cut", price: "$35", desc: "Traditional scissor cut & style" },
  { id: "fade", label: "Skin Fade", price: "$40", desc: "Clean taper & skin fade finish" },
  { id: "cut-beard", label: "Cut & Beard", price: "$60", desc: "Full cut with beard trim & shape" },
  { id: "kids-cut", label: "Kids Cut", price: "$20", desc: "Ages 12 and under" },
];

const barbers = ["Jerome", "Botax"];

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

const validationSchema = Yup.object({
  name: Yup.string().min(2, "Name too short").required("Name is required"),
  phone: Yup.string()
    .matches(/^\+?[0-9\s\-().]{7,15}$/, "Enter a valid phone number")
    .required("Phone is required"),
  service: Yup.string().required("Please select a service"),
  barber: Yup.string().required("Please select a barber"),
  date: Yup.string()
    .required("Please pick a date")
    .test("not-past", "Date cannot be in the past", (val) => {
      if (!val) return false;
      return new Date(val) >= new Date(new Date().toDateString());
    }),
  time: Yup.string().required("Please pick a time slot"),
  notes: Yup.string().max(200, "Max 200 characters"),
});

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold text-zinc-400 tracking-wide">{children}</label>;
}

function FieldError({ error, touched }: { error?: string; touched?: boolean }) {
  if (!touched || !error) return null;
  return <p className="text-red-400 text-xs mt-1">{error}</p>;
}

const inputClass =
  "bg-zinc-800 border border-zinc-700 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/30 text-white placeholder:text-zinc-600 rounded-lg px-4 py-3 text-sm transition-all w-full";

export default function BookAnAppointment() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      service: "",
      barber: "",
      date: "",
      time: "",
      notes: "",
    },
    validationSchema,
    onSubmit: (_values, helpers) => {
      helpers.setStatus("success");
    },
  });

  const today = new Date().toISOString().split("T")[0];

  if (formik.status === "success") {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(251,191,36,0.07),transparent)] pointer-events-none" />

        <div className="relative w-full max-w-sm">
          <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-8 shadow-2xl">
            {/* Top accent line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent rounded-full" />

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-400/10 border border-amber-400/20 rounded-full mb-4">
                <span className="text-2xl">💈</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Appointment Confirmed</h2>
              <p className="text-zinc-400 text-sm mt-2">
                We'll send a confirmation to <span className="text-amber-400 font-medium">{formik.values.name.split(" ")[0]}</span> shortly.
              </p>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-700/60 rounded-xl divide-y divide-zinc-700/60 mb-6">
              {[
                ["Service", services.find((s) => s.id === formik.values.service)?.label],
                ["Barber", formik.values.barber],
                ["Date", new Date(formik.values.date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })],
                ["Time", formik.values.time],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center px-4 py-3">
                  <span className="text-zinc-500 text-sm">{k}</span>
                  <span className="text-white text-sm font-medium">{v}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/")}
              className="w-full bg-amber-400 hover:bg-amber-300 text-black font-semibold py-3 rounded-xl text-sm transition-all cursor-pointer hover:shadow-[0_0_24px_rgba(251,191,36,0.25)] active:scale-[0.98]"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(251,191,36,0.06),transparent)] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-900/95 backdrop-blur-md px-5 py-4 flex items-center justify-between">
        <button onClick={() => navigate("/")} className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm flex items-center gap-2">
          ← Back
        </button>
        <span className="text-amber-400 font-bold tracking-widest text-sm">ROMJE</span>
        <div className="w-14" />
      </header>

      <div className="relative max-w-lg mx-auto px-5 py-10">
        {/* Page header */}
        <div className="mb-8">
          <p className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">Book an Appointment</p>
          <h1 className="text-3xl font-bold text-white tracking-tight">Reserve Your Session</h1>
          <p className="text-zinc-400 text-sm mt-2">Fill in your details below and we'll get you in the chair.</p>
        </div>

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-6">
          {/* Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <FieldLabel>Full Name</FieldLabel>
              <input id="name" type="text" placeholder="John Smith" className={inputClass} {...formik.getFieldProps("name")} />
              <FieldError error={formik.errors.name} touched={formik.touched.name} />
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel>Phone Number</FieldLabel>
              <input id="phone" type="tel" placeholder="+1 555 000 1234" className={inputClass} {...formik.getFieldProps("phone")} />
              <FieldError error={formik.errors.phone} touched={formik.touched.phone} />
            </div>
          </div>

          {/* Service */}
          <div className="flex flex-col gap-1.5">
            <FieldLabel>Select a Service</FieldLabel>
            <div className="grid grid-cols-2 gap-3">
              {services.map((s) => {
                const selected = formik.values.service === s.id;
                return (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => formik.setFieldValue("service", s.id)}
                    className={`px-4 py-3.5 text-left rounded-xl border transition-all cursor-pointer ${
                      selected ? "bg-amber-400/10 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.12)]" : "bg-zinc-800 border-zinc-700 hover:border-zinc-600"
                    }`}
                  >
                    <div className={`font-semibold text-sm ${selected ? "text-amber-400" : "text-white"}`}>{s.label}</div>
                    <div className="text-zinc-500 text-xs mt-0.5">{s.desc}</div>
                    <div className={`text-xs font-bold mt-1.5 ${selected ? "text-amber-400" : "text-zinc-400"}`}>{s.price}</div>
                  </button>
                );
              })}
            </div>
            <FieldError error={formik.errors.service} touched={formik.touched.service} />
          </div>

          {/* Barber & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <FieldLabel>Barber</FieldLabel>
              <div className="relative">
                <select id="barber" className={`${inputClass} appearance-none pr-10 cursor-pointer`} {...formik.getFieldProps("barber")}>
                  <option value="" disabled className="bg-zinc-900">
                    Select a barber
                  </option>
                  {barbers.map((b) => (
                    <option key={b} value={b} className="bg-zinc-900">
                      {b}
                    </option>
                  ))}
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <FieldError error={formik.errors.barber} touched={formik.touched.barber} />
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel>Date</FieldLabel>
              <input id="date" type="date" min={today} className={`${inputClass} [color-scheme:dark]`} {...formik.getFieldProps("date")} />
              <FieldError error={formik.errors.date} touched={formik.touched.date} />
            </div>
          </div>

          {/* Time */}
          <div className="flex flex-col gap-1.5">
            <FieldLabel>Preferred Time</FieldLabel>
            <div className="grid grid-cols-5 gap-2">
              {timeSlots.map((t) => {
                const selected = formik.values.time === t;
                return (
                  <button
                    type="button"
                    key={t}
                    onClick={() => formik.setFieldValue("time", t)}
                    className={`py-2.5 text-xs font-medium rounded-lg border transition-all cursor-pointer ${
                      selected
                        ? "bg-amber-400/10 border-amber-400 text-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.1)]"
                        : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
            <FieldError error={formik.errors.time} touched={formik.touched.time} />
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-1.5">
            <FieldLabel>
              Notes <span className="text-zinc-600 font-normal">(optional)</span>
            </FieldLabel>
            <textarea id="notes" rows={3} placeholder="Any specific requests or details..." className={`${inputClass} resize-none`} {...formik.getFieldProps("notes")} />
            <div className="flex justify-end">
              <span className="text-zinc-600 text-xs">{formik.values.notes.length}/200</span>
            </div>
            <FieldError error={formik.errors.notes} touched={formik.touched.notes} />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-black font-semibold py-3.5 rounded-xl text-sm transition-all cursor-pointer hover:shadow-[0_0_28px_rgba(251,191,36,0.3)] active:scale-[0.98]"
            >
              {formik.isSubmitting ? "Booking..." : "Confirm Appointment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
