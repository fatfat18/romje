import { useState } from "react";
import { useFormik } from "formik";
// import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

type Role = "admin" | "barber";

// const validationSchema = Yup.object({
//   email: Yup.string().email("Enter a valid email").required("Email is required"),
//   password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
// });

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("barber");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    // validationSchema,
    onSubmit: async (values, helpers) => {
      setLoginError(null);
      // TODO: replace with real auth call
      await new Promise((r) => setTimeout(r, 800));
      if (values.email === "wrong@test.com") {
        setLoginError("Invalid email or password. Please try again.");
        helpers.setSubmitting(false);
        return;
      }
      navigate(role === "admin" ? "/admin/dashboard" : "/barber/dashboard");
    },
  });

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-5">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-400/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-amber-400 text-2xl font-black tracking-widest uppercase">💈 ROMJE</span>
          <p className="text-zinc-500 text-sm mt-1">Management Portal</p>
        </div>

        {/* Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          {/* Role toggle */}
          <div className="flex bg-zinc-800 rounded-xl p-1 mb-7">
            {(["barber", "admin"] as Role[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRole(r);
                  setLoginError(null);
                }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg capitalize transition-all cursor-pointer ${role === r ? "bg-amber-400 text-black shadow" : "text-zinc-400 hover:text-white"}`}
              >
                {r === "admin" ? "👑 Admin" : "✂️ Barber"}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <h1 className="text-xl font-black text-white">Welcome back</h1>
            <p className="text-zinc-500 text-sm mt-1">
              Sign in as <span className="text-amber-400 capitalize font-semibold">{role}</span>
            </p>
          </div>

          {/* Error banner */}
          {loginError && (
            <div className="mb-5 flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3">
              <span className="mt-0.5 shrink-0">⚠️</span>
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@romje.com"
                autoComplete="email"
                className={`bg-zinc-800/60 border rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors w-full ${
                  formik.touched.email && formik.errors.email ? "border-red-500/60 focus:border-red-500" : "border-zinc-700 focus:border-amber-400"
                }`}
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && <span className="text-red-400 text-xs">{formik.errors.email}</span>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs text-amber-400 hover:text-amber-300 transition-colors cursor-pointer">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`bg-zinc-800/60 border rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors w-full ${
                    formik.touched.password && formik.errors.password ? "border-red-500/60 focus:border-red-500" : "border-zinc-700 focus:border-amber-400"
                  }`}
                  {...formik.getFieldProps("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer text-xs select-none"
                  tabIndex={-1}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && <span className="text-red-400 text-xs">{formik.errors.password}</span>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full mt-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-60 disabled:cursor-not-allowed text-black font-bold py-3.5 rounded-full text-sm transition-all hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              {formik.isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>

        {/* Back to site */}
        <div className="text-center mt-6">
          <button onClick={() => navigate("/")} className="text-zinc-600 hover:text-zinc-400 text-sm transition-colors cursor-pointer">
            ← Back to site
          </button>
        </div>
      </div>
    </div>
  );
}
