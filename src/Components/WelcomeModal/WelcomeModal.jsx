import { Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext/AuthContext";

export default function WelcomeModal() {
  const { welcomeName, setWelcomeName } = useAuth();

  if (!welcomeName) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div className="relative w-full max-w-[448px] rounded-3xl border border-emerald-500/30 bg-[#0d0e1a] px-8 py-10 text-center">
        <div className="mx-auto w-20 h-20 rounded-full border-4 border-emerald-500 bg-emerald-500/10 flex items-center justify-center">
          <Check size={38} className="text-emerald-400" strokeWidth={3} />
        </div>

        <h2 className="font-display text-3xl text-white mt-6">Welcome to MAHI!</h2>
        <p className="text-sm text-white/70 mt-3">
          Your luxury account for {welcomeName} is now active.
        </p>

        <button
          onClick={() => setWelcomeName(null)}
          className="mt-6 h-11 px-10 rounded-full bg-emerald-500 text-[#04120c] text-[12px] font-bold tracking-[0.2em] uppercase hover:brightness-110 transition cursor-pointer"
        >
          Continue
        </button>
      </div>
    </div>
  );
}