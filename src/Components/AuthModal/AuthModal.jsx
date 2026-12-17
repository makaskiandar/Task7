import { useState } from "react";
import { X } from "lucide-react";
import { useAuth, DEMO_ACCOUNTS } from "../../context/AuthContext/AuthContext";

const inputClass =
  "w-full h-12 rounded-xl bg-[#07080f] border border-white/10 px-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#e0b94f] transition";

const emptyForm = { name: "", email: "", city: "", password: "" };

export default function AuthModal() {
  const { isAuthOpen, closeAuth, authTab, setAuthTab, signIn, signUp } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  if (!isAuthOpen) return null;

  const isSignIn = authTab === "signin";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const switchTab = (tab) => {
    setAuthTab(tab);
    setError("");
  };

  const handleClose = () => {
    setForm(emptyForm);
    setError("");
    closeAuth();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = isSignIn
      ? signIn(form.email, form.password)
      : signUp(form);

    if (result.ok) {
      setForm(emptyForm);
      setError("");
    } else {
      setError(result.error);
    }
  };

  const fillDemo = (account) => {
    setForm({ ...emptyForm, email: account.email, password: account.password });
    setError("");
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div onClick={handleClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div className="relative w-full max-w-[448px] max-h-[95vh] overflow-y-auto rounded-3xl border border-[#e0b94f]/30 bg-[#0d0e1a] p-8 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        {/* Heading */}
        <div className="flex items-start justify-between">
          <div>
            <p className="font-display text-3xl tracking-[0.3em] text-[#e0b94f]">MAHI</p>
            <p className="text-xs text-white/60 mt-1">Access your Maison account or studio portal</p>
          </div>
          <button
            onClick={handleClose}
            className="text-white/70 hover:text-[#e0b94f] transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-1 mt-6 p-1 rounded-xl border border-white/10 bg-[#07080f]">
          {[
            { id: "signin", label: "Sign In" },
            { id: "signup", label: "Sign Up" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchTab(tab.id)}
              className={`h-10 rounded-lg text-sm font-semibold transition cursor-pointer ${
                authTab === tab.id
                  ? "bg-[#d4af37] text-[#090a12]"
                  : "text-white/80 hover:text-[#e0b94f]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {!isSignIn && (
            <div>
              <label className="text-xs font-medium text-white/70 block mb-1.5">Full Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Ayesha Khan"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-white/70 block mb-1.5">Email Address</label>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder={isSignIn ? "Enter your email" : "you@example.com"}
              className={inputClass}
            />
          </div>

          {isSignIn ? (
            <div>
              <label className="text-xs font-medium text-white/70 block mb-1.5">Password</label>
              <input
                required
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-white/70 block mb-1.5">City</label>
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Lahore"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-white/70 block mb-1.5">Password</label>
                <input
                  required
                  minLength={6}
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-[12px] font-bold tracking-[0.25em] uppercase shadow-[0_0_25px_rgba(224,185,79,0.3)] hover:brightness-110 transition cursor-pointer"
          >
            {isSignIn ? "Sign In" : "Create MAHI Account"}
          </button>
        </form>

        {/* Quick credentials (sign in tab only) */}
        {isSignIn && (
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-center text-[10px] tracking-[0.2em] uppercase text-white/40">
              Quick Portal Credentials
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => fillDemo(acc)}
                  className="rounded-xl border border-white/10 bg-[#11121f] py-3 px-2 hover:border-[#e0b94f]/50 transition cursor-pointer"
                >
                  <p
                    className={`text-xs font-semibold ${
                      acc.role === "admin" ? "text-violet-400" : "text-[#e8c566]"
                    }`}
                  >
                    {acc.role === "admin" ? "Admin Panel" : "Super Admin"}
                  </p>
                  <p className="text-[10px] text-white/50 mt-1 truncate">{acc.email}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}