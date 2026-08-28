import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const services = [
  { id: "classic-cut", label: "Classic Cut", price: "$35" },
  { id: "fade", label: "Skin Fade", price: "$40" },
  { id: "cut-beard", label: "Cut & Beard Combo", price: "$60" },
  { id: "kids-cut", label: "Kids Cut", price: "$20" },
];

// const barbers = ["Any Available", "James R.", "Marcus T.", "Leo V."];

const barbers = ["Jerome", "Botax"];

const timeSlots = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "1:00 PM", "2:00 PM", "2:30 PM", "3:00 PM", "4:00 PM", "5:00 PM", "5:30 PM", "6:00 PM"];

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

function InputField({ label, error, touched, children }: { label: string; error?: string; touched?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{label}</label>
      {children}
      {touched && error && <span className="text-red-400 text-xs">{error}</span>}
    </div>
  );
}

const inputClass = "bg-zinc-800/60 border border-zinc-700 focus:border-amber-400 focus:outline-none text-white placeholder:text-zinc-600 rounded-xl px-4 py-3 text-sm transition-colors w-full";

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
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-5">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-6">💈</div>
          <h2 className="text-3xl font-black text-white mb-3">You're Booked!</h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            We'll confirm your appointment via text shortly. See you soon, <span className="text-amber-400 font-semibold">{formik.values.name.split(" ")[0]}</span>!
          </p>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-sm text-left space-y-3 mb-8">
            {[
              ["Service", services.find((s) => s.id === formik.values.service)?.label],
              ["Barber", formik.values.barber],
              ["Date", new Date(formik.values.date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })],
              ["Time", formik.values.time],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <span className="text-zinc-500">{k}</span>
                <span className="text-white font-semibold">{v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => navigate("/")} className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold py-3 rounded-full transition-all cursor-pointer">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 px-5 py-4 flex items-center gap-4">
        <button onClick={() => navigate("/")} className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm flex items-center gap-2">
          ← Back
        </button>
        <span className="text-amber-400 font-black tracking-widest text-sm uppercase">💈 ROMJE</span>
      </div>

      <div className="max-w-lg mx-auto px-5 py-10">
        {/* Title */}
        <div className="mb-8">
          <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase">Step 1 of 1</span>
          <h1 className="text-3xl font-black mt-2 tracking-tight">Book an Appointment</h1>
          <p className="text-zinc-400 text-sm mt-2">Fill in your details and we'll get you in the chair.</p>
        </div>

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
          {/* Name */}
          <InputField label="Full Name" error={formik.errors.name} touched={formik.touched.name}>
            <input id="name" type="text" placeholder="John Smith" className={inputClass} {...formik.getFieldProps("name")} />
          </InputField>

          {/* Phone */}
          <InputField label="Phone Number" error={formik.errors.phone} touched={formik.touched.phone}>
            <input id="phone" type="tel" placeholder="+1 555 000 1234" className={inputClass} {...formik.getFieldProps("phone")} />
          </InputField>

          {/* Service */}
          <InputField label="Service" error={formik.errors.service} touched={formik.touched.service}>
            <div className="grid grid-cols-2 gap-3">
              {services.map((s) => {
                const selected = formik.values.service === s.id;
                return (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => formik.setFieldValue("service", s.id)}
                    className={`rounded-xl px-4 py-3 text-left border transition-all cursor-pointer ${
                      selected ? "bg-amber-400 border-amber-400 text-black" : "bg-zinc-800/60 border-zinc-700 text-white hover:border-zinc-500"
                    }`}
                  >
                    <div className="font-bold text-sm">{s.label}</div>
                    <div className={`text-xs mt-0.5 ${selected ? "text-black/70" : "text-zinc-400"}`}>{s.price}</div>
                  </button>
                );
              })}
            </div>
          </InputField>

          {/* Barber */}
          <InputField label="Barber" error={formik.errors.barber} touched={formik.touched.barber}>
            <select id="barber" className={`${inputClass} appearance-none`} {...formik.getFieldProps("barber")}>
              <option value="" disabled>
                Select a barber
              </option>
              {barbers.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </InputField>

          {/* Date */}
          <InputField label="Date" error={formik.errors.date} touched={formik.touched.date}>
            <input id="date" type="date" min={today} className={`${inputClass} [color-scheme:dark]`} {...formik.getFieldProps("date")} />
          </InputField>

          {/* Time */}
          <InputField label="Time Slot" error={formik.errors.time} touched={formik.touched.time}>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((t) => {
                const selected = formik.values.time === t;
                return (
                  <button
                    type="button"
                    key={t}
                    onClick={() => formik.setFieldValue("time", t)}
                    className={`rounded-xl py-2.5 text-sm font-semibold border transition-all cursor-pointer ${
                      selected ? "bg-amber-400 border-amber-400 text-black" : "bg-zinc-800/60 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </InputField>

          {/* Notes */}
          <InputField label="Notes (optional)" error={formik.errors.notes} touched={formik.touched.notes}>
            <textarea id="notes" rows={3} placeholder="Any specific requests or details..." className={`${inputClass} resize-none`} {...formik.getFieldProps("notes")} />
            <span className="text-zinc-600 text-xs text-right">{formik.values.notes.length}/200</span>
          </InputField>

          {/* Submit */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-black font-bold py-4 rounded-full text-base transition-all hover:scale-[1.02] active:scale-95 cursor-pointer mt-2 shadow-lg shadow-amber-400/20"
          >
            {formik.isSubmitting ? "Booking..." : "Confirm Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
}
