import { useState } from "react";
import { X } from "lucide-react";
import confetti from "canvas-confetti";
import { useCart } from "../../context/CartContext/CartContext";
import { tablesDB, ID, DB_ID, ORDERS_TABLE } from "../../lib/appwrite";

const inputClass =
  "w-full h-11 rounded-xl bg-[#090a12] border border-white/10 px-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#e0b94f] transition";

const emptyForm = { name: "", email: "", address: "", payment: "Luxury Card / Apple Pay" };

export default function CheckoutModal() {
  const { items, subtotal, clearCart, isCheckoutOpen, setIsCheckoutOpen, setOrder } = useCart();

  const [form, setForm] = useState(emptyForm);
  const [placing, setPlacing] = useState(false);
  const [orderError, setOrderError] = useState("");

  if (!isCheckoutOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const fireConfetti = () => {
    const colors = ["#e8c566", "#c9a23f", "#ffffff", "#5b45c9", "#d9a5a0"];
    const shared = { colors, zIndex: 200, ticks: 250 };

    confetti({ ...shared, particleCount: 120, spread: 90, origin: { x: 0.5, y: 0.3 } });
    setTimeout(() => {
      confetti({ ...shared, particleCount: 60, angle: 60, spread: 70, origin: { x: 0, y: 0.6 } });
      confetti({ ...shared, particleCount: 60, angle: 120, spread: 70, origin: { x: 1, y: 0.6 } });
    }, 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setOrderError("");

    const orderNumber = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      await tablesDB.createRow({
        databaseId: DB_ID,
        tableId: ORDERS_TABLE,
        rowId: ID.unique(),
        data: {
          orderNumber,
          customerName: form.name.trim(),
          customerEmail: form.email.trim(),
          address: form.address.trim(),
          payment: form.payment,
          items: items.map((i) => `${i.qty}× ${i.name}`).join(", "),
          total: subtotal,
          status: "Pending",
        },
      });
    } catch (err) {
      setOrderError(err.message);
      setPlacing(false);
      return;
    }

    setOrder({ id: orderNumber, name: form.name.split(" ")[0], total: subtotal });
    clearCart();
    setIsCheckoutOpen(false);
    setForm(emptyForm);
    setPlacing(false);
    fireConfetti();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        onClick={() => setIsCheckoutOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-[510px] rounded-3xl border border-[#e0b94f]/30 bg-[#0d0e1a] p-8 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-3xl text-white">Luxury Checkout</h2>
            <p className="text-xs text-white/50 mt-1">Complete your Maison MAHI order</p>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="text-white/70 hover:text-[#e0b94f] transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-white/70 block mb-1.5">Full Name *</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-xs text-white/70 block mb-1.5">Email *</label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-white/70 block mb-1.5">Delivery Address *</label>
            <input
              required
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Street, City, Postal Code"
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-xs text-white/70 block mb-1.5">Payment Method</label>
            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
              className={`${inputClass} cursor-pointer`}
            >
              <option>Luxury Card / Apple Pay</option>
              <option>Cash on Delivery</option>
              <option>Bank Transfer</option>
            </select>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#11121f] px-5 py-5">
            <span className="text-xs text-white/60">Order Total (Complimentary Shipping)</span>
            <span className="text-xl font-bold text-[#e8c566]">${subtotal.toFixed(2)}</span>
          </div>

          {orderError && <p className="text-xs text-rose-400">{orderError}</p>}

          <button
            type="submit"
            disabled={placing}
            className="w-full h-14 rounded-full bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-[12px] font-bold tracking-[0.25em] uppercase shadow-[0_0_25px_rgba(224,185,79,0.3)] hover:brightness-110 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {placing ? "Placing Order..." : "Place Order Now"}
          </button>
        </form>
      </div>
    </div>
  );
}