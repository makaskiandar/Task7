import { useOps } from "../../../context/OpsContext/OpsContext";
import { cardClass } from "../../../Components/adminStyles";

const STATUSES = ["Pending", "Processing", "Shipped", "Delivered"];

export default function Orders() {
  const { orders, loading, updateOrderStatus } = useOps();

  return (
    <>
      <div>
        <h2 className="text-2xl font-bold">Customer Orders</h2>
        <p className="text-sm text-white/55 mt-1">Real-time orders placed from the MAHI storefront.</p>
      </div>

      <section className={`${cardClass} border-[#3a3668]/60 p-4 overflow-x-auto`}>
        {loading ? (
          <p className="text-sm text-white/50 p-4">Loading...</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-white/50 p-4">No orders yet. Place one from the storefront.</p>
        ) : (
          <table className="w-full text-left min-w-[860px]">
            <thead>
              <tr className="text-[11px] tracking-[0.15em] uppercase text-white/45">
                <th className="px-4 py-4 font-semibold">Order ID</th>
                <th className="px-4 py-4 font-semibold">Customer</th>
                <th className="px-4 py-4 font-semibold">Items</th>
                <th className="px-4 py-4 font-semibold">Total</th>
                <th className="px-4 py-4 font-semibold">Date</th>
                <th className="px-4 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.$id} className="border-t border-white/10 hover:bg-white/[0.02]">
                  <td className="px-4 py-5 text-sm font-bold text-violet-400">{o.orderNumber}</td>
                  <td className="px-4 py-5">
                    <p className="text-sm font-semibold">{o.customerName}</p>
                    <p className="text-xs text-white/50">{o.customerEmail}</p>
                  </td>
                  <td className="px-4 py-5 text-xs text-white/75 max-w-[300px]">{o.items}</td>
                  <td className="px-4 py-5 text-sm font-bold text-[#e8c566]">
                    ${Number(o.total).toFixed(2)}
                  </td>
                  <td className="px-4 py-5 text-xs text-white/55">{o.$createdAt.slice(0, 10)}</td>
                  <td className="px-4 py-5">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.$id, e.target.value)}
                      className="h-9 rounded-lg bg-[#090a12] border border-white/15 px-3 text-xs text-white outline-none focus:border-[#8b7cf6] cursor-pointer"
                    >
                      {STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}