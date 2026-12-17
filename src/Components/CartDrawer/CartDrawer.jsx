import { X } from "lucide-react";
import { useCart } from "../../context/CartContext/CartContext";

export default function CartDrawer() {
  const {
    items,
    cartCount,
    subtotal,
    increaseQty,
    decreaseQty,
    removeItem,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
  } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      className={`fixed inset-0 z-[60] ${isCartOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isCartOpen}
    >
      {/* Dark blurred overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-[455px] bg-[#0d0e1a] border-l border-white/10 flex flex-col transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-6 border-b border-white/10">
          <div>
            <h2 className="font-display text-2xl text-white">Your MAHI Bag</h2>
            <p className="text-xs text-white/50 mt-1">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-white/70 hover:text-[#e0b94f] transition cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 && (
            <p className="text-center text-sm text-white/50 mt-20">Your bag is empty.</p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border border-white/10 bg-[#11121f] rounded-2xl p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover bg-[#15151f]"
              />

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                <p className="text-xs text-[#e0b94f] mt-0.5">${item.price.toFixed(2)}</p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-6 h-6 rounded-full bg-white/10 text-white text-sm hover:bg-white/20 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-xs text-white w-3 text-center">{item.qty}</span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    className="w-6 h-6 rounded-full bg-white/10 text-white text-sm hover:bg-white/20 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-bold text-white">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-[11px] text-rose-400 hover:text-rose-300 mt-3 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-6 py-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/60">Subtotal</span>
            <span className="text-2xl font-bold text-[#e8c566]">${subtotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={items.length === 0}
            className="w-full mt-5 h-14 rounded-full bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-[12px] font-bold tracking-[0.25em] uppercase hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}