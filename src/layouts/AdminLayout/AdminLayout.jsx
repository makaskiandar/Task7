import { NavLink, Outlet, Link } from "react-router-dom";
import { Layers, Package, Clock, ExternalLink, Store, LogOut, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { CatalogProvider, useCatalog } from "../../context/CatalogContext/CatalogContext";

const navItems = [
  { to: "/admin/category", label: "Category", icon: Layers },
  { to: "/admin/product", label: "Product", icon: Package },
  { to: "/admin/approvals", label: "Pending Approvals", icon: Clock, badge: true },
];

function Shell() {
  const { user, logout } = useAuth();
  const { categories, products, pendingCount, error } = useCatalog();

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const stats = [
    { label: "Total Categories", value: categories.length, icon: Layers, iconBox: "bg-[#27255a] text-violet-300", valueClass: "text-white" },
    { label: "Total Products", value: products.length, icon: Sparkles, iconBox: "bg-[#3a3016] text-[#e8c566]", valueClass: "text-white" },
    { label: "Awaiting Super Admin", value: pendingCount, icon: Clock, iconBox: "bg-[#3a3016] text-[#e8c566]", valueClass: "text-[#e8c566]" },
  ];

  return (
    <div className="min-h-screen flex bg-[#090a12] text-white">
      {/* Sidebar */}
      <aside className="sticky top-0 h-screen w-[255px] shrink-0 flex flex-col border-r border-white/10 bg-[#0c0d1a] px-5 py-6">
        <div className="flex items-center gap-3 px-1">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#e8c566] to-[#b8923a] flex items-center justify-center font-display text-xl font-semibold text-[#090a12]">
            M
          </div>
          <div className="leading-none">
            <p className="font-display text-xl tracking-[0.3em] text-[#e8d9b0]">MAHI</p>
            <p className="text-[9px] tracking-[0.25em] text-white/50 mt-1">ADMIN STUDIO</p>
          </div>
        </div>

        <p className="mt-10 mb-3 px-1 text-[10px] tracking-[0.25em] text-white/40">MANAGEMENT</p>

        <nav className="space-y-1">
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 h-11 px-4 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-[#8b7cf6] text-white shadow-[0_0_25px_rgba(139,124,246,0.35)]"
                    : "text-white/75 hover:bg-white/5"
                }`
              }
            >
              <Icon size={16} />
              <span className="flex-1">{label}</span>
              {badge && pendingCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#3a3016] text-[#e8c566] text-[11px] font-bold flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-5 border-t border-white/10 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 h-10 px-4 text-xs text-white/75 hover:text-[#e8c566] transition"
          >
            <Store size={15} />
            View Live Storefront
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-3 h-10 px-4 text-xs text-rose-400 hover:text-rose-300 transition cursor-pointer"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="h-[69px] border-b border-white/10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold">Hello, {user.name} 👋</h1>
            <span className="rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-[11px] text-violet-300">
              Creator Portal
            </span>
          </div>

          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="flex items-center gap-2 h-10 px-4 rounded-xl border border-white/15 text-xs text-white/85 hover:border-[#8b7cf6] transition"
            >
              <ExternalLink size={13} />
              Storefront
            </Link>
            <div className="flex items-center gap-3 pl-5 border-l border-white/10">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-violet-400 to-[#e8c566] flex items-center justify-center text-xs font-bold text-white">
                {initials}
              </div>
              <div className="leading-tight">
                <p className="text-xs font-semibold">{user.name}</p>
                <p className="text-[11px] text-white/50">{user.email}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-8 space-y-6">
          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
              Could not load data from Appwrite: {error}
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-3">
            {stats.map(({ label, value, icon: Icon, iconBox, valueClass }) => (
              <div
                key={label}
                className="rounded-3xl border border-white/10 bg-[#0d0e1a] px-6 py-5 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs text-white/60">{label}</p>
                  <p className={`text-3xl font-bold mt-1 ${valueClass}`}>{value}</p>
                </div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBox}`}>
                  <Icon size={19} />
                </div>
              </div>
            ))}
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  return (
    <CatalogProvider>
      <Shell />
    </CatalogProvider>
  );
}