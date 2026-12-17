import { useState } from "react";
import { X } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import { categories, products } from "../../data/products";

export default function Products({ selected, onSelect }) {
  const [sort, setSort] = useState("featured");

  const selectedCategory = categories.find((c) => c.id === selected);

  // 1. filter
  const filtered =
    selected === "all" ? products : products.filter((p) => p.category === selected);

  // 2. sort (copy first so we never change the original array)
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return a.id - b.id; // featured
  });

  const getCategoryName = (id) => categories.find((c) => c.id === id)?.name;

  return (
    <section id="products" className="border-b border-white/10 py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Heading row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#e0b94f]">
              Selected Category
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white mt-2">
              {selectedCategory?.name}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {selected !== "all" && (
              <button
                onClick={() => onSelect("all")}
                className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 h-10 text-xs text-white/80 hover:border-[#e0b94f] hover:text-[#e0b94f] transition cursor-pointer"
              >
                <X size={12} />
                Show All Categories
              </button>
            )}

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-[#0d0e1a] border border-white/15 rounded-full px-4 h-10 text-xs text-white/80 outline-none focus:border-[#e0b94f] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {sorted.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={getCategoryName(product.category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}