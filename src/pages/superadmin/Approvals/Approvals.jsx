import { useState } from "react";
import { Layers, Package, Check } from "lucide-react";
import { useCatalog } from "../../../context/CatalogContext/CatalogContext";
import { cardClass } from "../../../Components/adminStyles";

function QueueRow({ image, round, hint, title, subtitle, busy, approveLabel, onApprove, onReject }) {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-[#0b0c17] p-4">
      <img
        src={image}
        alt={title}
        className={`w-14 h-14 object-cover bg-[#15151f] ${
          round ? "rounded-full border-2 border-[#b8923a]/70" : "rounded-lg"
        }`}
      />
      <div className="flex-1 min-w-[180px]">
        <p className="text-[11px] font-medium text-[#e8c566]">{hint}</p>
        <p className="text-lg font-bold leading-tight">{title}</p>
        <p className="text-xs text-white/50 mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onReject}
          disabled={busy}
          className="h-10 px-5 rounded-xl bg-[#2a1520] text-rose-300 text-xs font-semibold hover:brightness-125 transition disabled:opacity-50 cursor-pointer"
        >
          Reject
        </button>
        <button
          onClick={onApprove}
          disabled={busy}
          className="h-10 px-5 rounded-xl bg-emerald-500 text-[#04120c] text-xs font-semibold inline-flex items-center gap-2 hover:brightness-110 transition disabled:opacity-50 cursor-pointer"
        >
          <Check size={14} />
          {busy ? "Working..." : approveLabel}
        </button>
      </div>
    </div>
  );
}

export default function Approvals() {
  const {
    categories,
    pendingCategories,
    pendingProducts,
    getCategoryName,
    setCategoryStatus,
    setProductStatus,
    deleteCategory,
    deleteProduct,
    loading,
  } = useCatalog();

  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const run = async (id, action) => {
    setBusyId(id);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const reject = (id, label, action) => {
    if (window.confirm(`Reject and permanently delete "${label}"?`)) run(id, action);
  };

  return (
    <>
      <div>
        <h2 className="text-2xl font-bold">Pending Approvals Queue</h2>
        <p className="text-sm text-white/55 mt-1">
          Approve or reject categories and products submitted by Admin to publish them live on the
          MAHI storefront.
        </p>
      </div>

      {error && <p className="text-xs text-rose-400">{error}</p>}

      {loading ? (
        <p className="text-sm text-white/50">Loading...</p>
      ) : (
        <>
          {/* Categories */}
          <section className={`${cardClass} border-[#3a3668]/60 p-7`}>
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-[#e8c566]">
                <Layers size={15} />
                Categories awaiting approval
              </h3>
              <span className="text-xs text-white/50">{pendingCategories.length} pending</span>
            </div>

            <div className="space-y-4 mt-5">
              {pendingCategories.length === 0 && (
                <p className="text-sm text-white/45">No categories waiting.</p>
              )}
              {pendingCategories.map((c) => (
                <QueueRow
                  key={c.$id}
                  round
                  image={c.image}
                  hint="Approve this category to upload"
                  title={c.name}
                  subtitle={c.tagline}
                  busy={busyId === c.$id}
                  approveLabel="Approve Category"
                  onApprove={() => run(c.$id, () => setCategoryStatus(c.$id, "published"))}
                  onReject={() => reject(c.$id, c.name, () => deleteCategory(c.$id))}
                />
              ))}
            </div>
          </section>

          {/* Products */}
          <section className={`${cardClass} p-7`}>
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-violet-400">
                <Package size={15} />
                Products awaiting approval
              </h3>
              <span className="text-xs text-white/50">{pendingProducts.length} pending</span>
            </div>

            <div className="space-y-4 mt-5">
              {pendingProducts.length === 0 && (
                <p className="text-sm text-white/45">No products waiting.</p>
              )}
              {pendingProducts.map((p) => {
                const cat = categories.find((c) => c.$id === p.categoryId);
                const catPending = cat && cat.status !== "published";
                return (
                  <QueueRow
                    key={p.$id}
                    image={p.image}
                    hint={`Approve this product to upload • ${getCategoryName(p.categoryId)}`}
                    title={p.name}
                    subtitle={`$${Number(p.price).toFixed(2)} • ${p.subtitle}${
                      catPending ? " • its category is still pending" : ""
                    }`}
                    busy={busyId === p.$id}
                    approveLabel="Approve Product"
                    onApprove={() => run(p.$id, () => setProductStatus(p.$id, "published"))}
                    onReject={() => reject(p.$id, p.name, () => deleteProduct(p.$id))}
                  />
                );
              })}
            </div>
          </section>
        </>
      )}
    </>
  );
}