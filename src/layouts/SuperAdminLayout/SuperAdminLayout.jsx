import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  CircleCheck,
  ShoppingCart,
  Users,
  Sparkles,
  Store,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { CatalogProvider, useCatalog } from "../../context/CatalogContext/CatalogContext";
import { OpsProvider, useOps } from "../../context/OpsContext/OpsContext";

const navItems = [
  { to: "/superadmin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/superadmin/approvals", label: "Pending Approvals", icon: CircleCheck, badge: true },
  { to: "/superadmin/orders", label: "All Orders", icon: ShoppingCart },
  { to: "/superadmin/users", label: "All Users", icon: Users },
  { to: "/superadmin/catalog", label: "Live Catalog", icon: Sparkles },
];

function Shell() {
  const { user, logout } = useAuth();
  const { pendingCount, error: catalogError } = useCatalog();
  const { error: opsError } = useOps();

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const error = catalogError || opsError;

  return (
    <div className="min-h-screen flex bg-[#090a12] text-white">
      {/* Sidebar */}
      <aside className="sticky top-0 h-screen w-[255px] shrink-0 flex flex-col border-r border-white/10 bg-[#0c0d1a] px-5 py-6">
        <div className="flex items-center gap-3 px-1">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-violet-400 to-[#e8c566] flex items-center justify-center font-display text-xl font-semibold text-white">
            M
          </div>
          <div className="leading-none">
            <p className="font-display text-xl tracking-[0.3em] text-[#e8d9b0]">MAHI</p>
            <p className="text-[9px] tracking-[0.25em] text-violet-400 mt-1">SUPER ADMIN</p>
          </div>
        </div>

        <p className="mt-10 mb-3 px-1 text-[10px] tracking-[0.25em] text-white/40">
          EXECUTIVE CONTROL
        </p>

        <nav className="space-y-1">
          {navItems.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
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
                <span className="w-5 h-5 rounded-full bg-amber-500 text-[#090a12] text-[11px] font-bold flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-5 border-t border-white/10 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 h-10 px-4 text-xs text-[#e8c566] hover:brightness-125 transition"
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
            <h1 className="text-xl font-bold">Executive Command Center</h1>
            <span className="rounded-full border border-[#e8c566]/40 bg-[#e8c566]/10 px-3 py-1 text-[11px] text-[#e8c566]">
              Super Admin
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
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function SuperAdminLayout() {
  return (
    <CatalogProvider>
      <OpsProvider>
        <Shell />
      </OpsProvider>
    </CatalogProvider>
  );
}