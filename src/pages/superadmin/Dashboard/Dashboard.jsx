import { useMemo } from "react";
import { Link } from "react-router-dom";
import { DollarSign, ShoppingBag, Users, Clock } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useCatalog } from "../../../context/CatalogContext/CatalogContext";
import { useOps } from "../../../context/OpsContext/OpsContext";
import { cardClass } from "../../../Components/adminStyles";

const COLORS = ["#d4af37", "#8b7cf6", "#d9a5a0", "#38bdf8", "#34d399", "#f472b6"];

export default function Dashboard() {
  const { orders, profiles, totalSales } = useOps();
  const { categories, products, pendingCount } = useCatalog();

  // Revenue per month for the last 6 months
  const monthly = useMemo(() => {
    const now = new Date();
    const buckets = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      buckets.push({
        key: `${d.getFullYear()}-${d.getMonth()}`,
        month: d.toLocaleString("en-US", { month: "short" }),
        revenue: 0,
      });
    }
    orders.forEach((o) => {
      const d = new Date(o.$createdAt);
      const bucket = buckets.find((b) => b.key === `${d.getFullYear()}-${d.getMonth()}`);
      if (bucket) bucket.revenue += Number(o.total || 0);
    });
    return buckets;
  }, [orders]);

  // Published products per published category
  const distribution = categories
    .filter((c) => c.status === "published")
    .map((c, i) => ({
      name: c.name,
      value: products.filter((p) => p.categoryId === c.$id && p.status === "published").length,
      color: COLORS[i % COLORS.length],
    }))
    .filter((d) => d.value > 0);

  const cards = [
    {
      label: "Total Sales",
      value: `$${totalSales.toFixed(2)}`,
      icon: DollarSign,
      to: "/superadmin/orders",
      linkText: "View Orders →",
      box: "border-violet-500/30 bg-violet-500/5",
      accent: "text-violet-300",
    },
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      to: "/superadmin/orders",
      linkText: "Manage Fulfillment →",
      box: "border-white/10",
      accent: "text-[#e8c566]",
    },
    {
      label: "Registered Users",
      value: profiles.length,
      icon: Users,
      to: "/superadmin/users",
      linkText: "Inspect Directory →",
      box: "border-white/10",
      accent: "text-sky-400",
    },
    {
      label: "Pending Approvals",
      value: pendingCount,
      icon: Clock,
      to: "/superadmin/approvals",
      linkText: "Review Queue →",
      box: "border-amber-500/30 bg-amber-500/5",
      accent: "text-[#e8c566]",
      valueClass: "text-[#e8c566]",
    },
  ];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, to, linkText, box, accent, valueClass }) => (
          <div key={label} className={`rounded-3xl border bg-[#0d0e1a] px-6 py-5 ${box}`}>
            <div className="flex items-center gap-2 text-xs text-white/65">
              <Icon size={14} className={accent} />
              {label}
            </div>
            <p className={`text-4xl font-bold mt-3 ${valueClass || "text-white"}`}>{value}</p>
            <Link to={to} className={`inline-block mt-3 text-xs font-medium ${accent}`}>
              {linkText}
            </Link>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        {/* Revenue chart */}
        <section className={`${cardClass} p-7`}>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold">Revenue &amp; Order Statistics</h2>
              <p className="text-xs text-white/50 mt-1">
                MAHI Haute Cosmetics monthly luxury performance
              </p>
            </div>
            <span className="rounded-lg bg-white/5 px-3 py-1.5 text-[11px] text-white/70">
              Last 6 months
            </span>
          </div>

          <div className="h-[300px] mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b7cf6" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#8b7cf6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v) => [`$${Number(v).toFixed(2)}`, "Revenue"]}
                  contentStyle={{
                    background: "#11121f",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8b7cf6"
                  strokeWidth={3}
                  fill="url(#revFill)"
                  dot={{ r: 5, fill: "#d4af37", stroke: "#d4af37" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Donut */}
        <section className={`${cardClass} p-7`}>
          <h2 className="text-lg font-bold">Catalog Distribution</h2>
          <p className="text-xs text-white/50 mt-1">Products across MAHI categories</p>

          {distribution.length === 0 ? (
            <p className="text-sm text-white/50 mt-10">No published products yet.</p>
          ) : (
            <>
              <div className="h-[240px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={70}
                      outerRadius={110}
                      stroke="none"
                    >
                      {distribution.map((d) => (
                        <Cell key={d.name} fill={d.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#11121f",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 12,
                        color: "#fff",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-2">
                {distribution.map((d) => (
                  <span key={d.name} className="flex items-center gap-2 text-[11px] text-white/80">
                    <span className="w-2.5 h-2.5" style={{ background: d.color }} />
                    {d.name}
                  </span>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </>
  );
}