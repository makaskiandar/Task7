import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useCatalog } from "../../../context/CatalogContext/CatalogContext";

export default function LiveCatalog() {
  const {
    categories,
    products,
    getCategoryName,
    countProducts,
    setCategoryStatus,
    setProductStatus,
    deleteCategory,
    deleteProduct,
    loading,
  } = useCatalog();

  const [error, setError] = useState("");

  const publishedCategories = categories.filter((c) => c.status === "published");
  const publishedProducts = products.filter((p) => p.status === "published");

  const run = async (action) => {
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
  };

  const confirmDelete = (label, extra, action) => {
    if (window.confirm(`Permanently delete "${label}"?${extra}`)) run(action);
  };

  const unpublishBtn =
    "flex-1 h-10 rounded-lg bg-[#2a1520] text-rose-300 text-xs font-semibold hover:brightness-125 transition cursor-pointer";
  const trashBtn =
    "w-10 h-10 rounded-lg bg-[#2a1520] text-rose-300 flex items-center justify-center hover:brightness-125 transition cursor-pointer";

  return (
    <>
      <div>
        <h2 className="text-2xl font-bold">Published Storefront Catalog</h2>
        <p className="text-sm text-white/55 mt-1">
          All live approved categories and products currently visible to customers.
        </p>
      </div>

      {error && <p className="text-xs text-rose-400">{error}</p>}

      {loading ? (
        <p className="text-sm text-white/50">Loading...</p>
      ) : (
        <>
          {/* Categories */}
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-3">Categories</p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {publishedCategories.map((c) => (
                <div key={c.$id} className="rounded-2xl border border-white/10 bg-[#0d0e1a] p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#b8923a]/70"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{c.name}</p>
                      <p className="text-xs text-white/50">{countProducts(c.$id)} products</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => run(() => setCategoryStatus(c.$id, "pending"))} className={unpublishBtn}>
                      Unpublish
                    </button>
                    <button
                      onClick={() =>
                        confirmDelete(c.name, " Its products will be deleted too.", () => deleteCategory(c.$id))
                      }
                      className={trashBtn}
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
              {publishedCategories.length === 0 && (
                <p className="text-sm text-white/45">No published categories.</p>
              )}
            </div>
          </div>

          {/* Products */}
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-3 mt-4">Products</p>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {publishedProducts.map((p) => (
                <div key={p.$id} className="rounded-2xl border border-white/10 bg-[#0d0e1a] overflow-hidden">
                  <div className="relative">
                    <img src={p.image} alt={p.name} className="w-full aspect-square object-cover bg-[#15151f]" />
                    <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold text-[#e8c566]">
                      {getCategoryName(p.categoryId)}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold leading-snug">{p.name}</p>
                    <p className="text-sm text-[#e8c566] mt-1">${Number(p.price).toFixed(2)}</p>
                    <div className="flex gap-2 mt-4">
                      <button onClick={() => run(() => setProductStatus(p.$id, "pending"))} className={unpublishBtn}>
                        Unpublish
                      </button>
                      <button
                        onClick={() => confirmDelete(p.name, "", () => deleteProduct(p.$id))}
                        className={trashBtn}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {publishedProducts.length === 0 && (
                <p className="text-sm text-white/45">No published products.</p>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}