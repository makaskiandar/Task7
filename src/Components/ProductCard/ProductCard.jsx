import { Plus, Star } from "lucide-react";
import { useCart } from "../../context/CartContext/CartContext";

export default function ProductCard({ product, categoryName }) {
  const { addToCart } = useCart();

  return (
    <div className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0d0e1a] hover:border-[#e0b94f]/50 transition-colors flex flex-col">
      {/* Image */}
      <div className="relative aspect-square bg-[#15151f] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute top-3 left-3 bg-black/60 backdrop-blur border border-white/15 text-[#e0b94f] text-[9px] font-semibold tracking-[0.15em] uppercase rounded-full px-3 py-1.5">
          {categoryName}
        </span>

        <button className="absolute bottom-3 right-3 bg-black/70 backdrop-blur border border-white/15 text-white text-[9px] font-semibold tracking-[0.15em] uppercase rounded-lg px-3 py-1.5 hover:text-[#e0b94f] transition-colors cursor-pointer">
          Quick View
        </button>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between text-[11px] text-white/50">
          <span>{product.subtitle}</span>
          <span className="flex items-center gap-1 text-[#e0b94f] font-medium">
            <Star size={10} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <h3 className="font-display text-xl text-white mt-2 leading-snug min-h-[56px]">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <p className="text-lg font-semibold text-white">${product.price.toFixed(2)}</p>
          <button
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-[10px] font-bold tracking-[0.15em] uppercase rounded-full px-4 h-8 hover:brightness-110 transition cursor-pointer"
          >
            <Plus size={12} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}