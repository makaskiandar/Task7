
import { Sparkles } from "lucide-react";
import { useCatalog } from "../../context/CatalogContext/CatalogContext";

export default function Categories({ selected, onSelect }) {
  const { categories, products, loading } = useCatalog();

  const publishedCategories = categories.filter(
    (cat) => cat.status === "published"
  );

  const getCount = (id) =>
    id === "all"
      ? products.filter((p) => p.status === "published").length
      : products.filter(
          (p) => p.status === "published" && p.categoryId === id
        ).length;

  return (
    <section
      id="categories"
      className="border-b border-white/10 bg-linear-to-b from-[#14110d] via-[#0c0c14] to-[#090a12] py-20"
    >
      <div className="max-w-[1400px] mx-auto px-6">

        <div className="text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#e0b94f]">
            Curated Worlds of Beauty
          </p>

          <h2 className="font-display text-4xl md:text-5xl text-white mt-3">
            Shop by Category
          </h2>

          <p className="text-sm text-white/60 mt-3">
            Select a signature circle to unveil its dedicated MAHI luxury collection.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-white/50 mt-12">
            Loading categories...
          </p>
        ) : (
          <div className="flex flex-wrap justify-center gap-8 md:gap-14 mt-14">

            <button
              onClick={() => onSelect("all")}
              className="group flex flex-col items-center cursor-pointer"
            >
              <div className={`w-28 h-28 md:w-32 md:h-32 rounded-full border-2 flex items-center justify-center bg-[#0d0e1a] transition-all ${
                selected === "all"
                  ? "border-[#e8c566] shadow-[0_0_35px_rgba(224,185,79,0.45)]"
                  : "border-[#b8923a]/70"
              }`}>
                <Sparkles size={30} className="text-[#e0b94f]" />
              </div>

              <p className="font-display text-lg mt-4 text-white">
                All Luxury
              </p>

              <p className="text-[10px] tracking-[0.2em] uppercase text-[#b8923a] mt-1">
                {getCount("all")} Products
              </p>
            </button>

            {publishedCategories.map((cat) => {
              const isActive = selected === cat.$id;

              return (
                <button
                  key={cat.$id}
                  onClick={() => onSelect(cat.$id)}
                  className="group flex flex-col items-center cursor-pointer"
                >
                  <div className={`w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                    isActive
                      ? "border-[#e8c566] shadow-[0_0_35px_rgba(224,185,79,0.45)] scale-105"
                      : "border-[#b8923a]/70 group-hover:border-[#e8c566] group-hover:scale-105"
                  }`}>
                    {cat.image ? (
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Sparkles size={26} className="text-[#e0b94f]" />
                      </div>
                    )}
                  </div>

                  <p className={`font-display text-lg mt-4 ${
                    isActive ? "text-[#e8c566]" : "text-white"
                  }`}>
                    {cat.name}
                  </p>

                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#b8923a] mt-1">
                    {getCount(cat.$id)} Products
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
