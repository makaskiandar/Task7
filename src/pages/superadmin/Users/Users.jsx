import { useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { useOps } from "../../../context/OpsContext/OpsContext";
import { cardClass } from "../../../Components/adminStyles";

export default function Users() {
  const { profiles, loading, deleteProfile } = useOps();
  const [query, setQuery] = useState("");

  const filtered = profiles.filter((p) =>
    `${p.name} ${p.email}`.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = async (p) => {
    if (window.confirm(`Remove ${p.name} from the directory?`)) {
      try {
        await deleteProfile(p.$id);
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Registered Users</h2>
          <p className="text-sm text-white/55 mt-1">Customers and portal accounts registered on MAHI.</p>
        </div>
        <div className="flex items-center gap-2 h-11 w-[280px] rounded-xl border border-white/10 bg-[#0d0e1a] px-4">
          <Search size={15} className="text-white/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users..."
            className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full"
          />
        </div>
      </div>

      <section className={`${cardClass} border-[#3a3668]/60 p-4 overflow-x-auto`}>
        {loading ? (
          <p className="text-sm text-white/50 p-4">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-white/50 p-4">No users found.</p>
        ) : (
          <table className="w-full text-left min-w-[760px]">
            <thead>
              <tr className="text-[11px] tracking-[0.15em] uppercase text-white/45">
                <th className="px-4 py-4 font-semibold">User</th>
                <th className="px-4 py-4 font-semibold">Location</th>
                <th className="px-4 py-4 font-semibold">Joined</th>
                <th className="px-4 py-4 font-semibold">Role / Tier</th>
                <th className="px-4 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const initials = p.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <tr key={p.$id} className="border-t border-white/10 hover:bg-white/[0.02]">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-violet-500/60 to-[#e8c566]/50 flex items-center justify-center text-xs font-bold">
                          {initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{p.name}</p>
                          <p className="text-xs text-white/50">{p.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-white/75">{p.city || "—"}</td>
                    <td className="px-4 py-4 text-xs text-white/60">{p.$createdAt.slice(0, 10)}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-[#3a3016] px-3 py-1 text-[11px] text-[#e8c566]">
                        {p.tier || "Member"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => handleDelete(p)}
                        title="Remove from directory"
                        className="text-white/45 hover:text-rose-400 transition cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}