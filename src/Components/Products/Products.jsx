
import { useState } from "react";
import { X } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import { useCatalog } from "../../context/CatalogContext/CatalogContext";

export default function Products({ selected, onSelect }) {
  const [sort, setSort] = useState("featured");

  const { categories, products, loading } = useCatalog();

  const publishedCategories = categories.filter(
    (c) => c.status === "published"
  );

  const publishedProducts = products.filter(
    (p) =>
      p.status === "published" &&
      (selected === "all" || p.categoryId === selected)
  );

  const selectedCategory = publishedCategories.find(
    (c) => c.$id === selected
  );

  const sorted = [...publishedProducts].sort((a, b) => {
    if (sort === "price-low") return Number(a.price) - Number(b.price);
    if (sort === "price-high") return Number(b.price) - Number(a.price);
    if (sort === "rating") return Number(b.rating) - Number(a.rating);
    return new Date(a.$createdAt) - new Date(b.$createdAt);
  });

  const getCategoryName = (id) =>
    publishedCategories.find((c) => c.$id === id)?.name || "Unknown";

  return (
    <section id="products" className="border-b border-white/10 py-20">
      <div className="max-w-[1400px] mx-auto px-6">

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#e0b94f]">
              Selected Category
            </p>

            <h2 className="font-display text-4xl md:text-5xl text-white mt-2">
              {selected === "all" ? "All Luxury" : selectedCategory?.name || "Products"}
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

        {loading ? (
          <p className="text-center text-white/50 mt-12">
            Loading products...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {sorted.map((product) => (
              <ProductCard
                key={product.$id}
                product={{
                  ...product,
                  id: product.$id,
                  price: Number(product.price),
                  rating: Number(product.rating || 5),
                }}
                categoryName={getCategoryName(product.categoryId)}
              />
            ))}

            {sorted.length === 0 && (
              <p className="text-white/50 col-span-full text-center py-12">
                No published products in this category yet.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
