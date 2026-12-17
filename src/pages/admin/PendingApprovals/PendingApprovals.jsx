import { useCatalog } from "../../../context/CatalogContext/CatalogContext";
import StatusBadge from "../../../Components/StatusBadge/StatusBadge";
import { cardClass } from "../../../Components/adminStyles";

function Row({ image, title, meta, status }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0b0c17] p-4">
      <img src={image} alt={title} className="w-14 h-14 rounded-xl object-cover bg-[#15151f]" />
      <div className="flex-1 min-w-0">
        <p className="font-semibold truncate">{title}</p>
        <p className="text-xs text-white/50 mt-0.5">{meta}</p>
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

export default function PendingApprovals() {
  const { pendingCategories, pendingProducts, getCategoryName, pendingCount, loading } = useCatalog();

  return (
    <section className={`${cardClass} p-6 space-y-8`}>
      <div>
        <h2 className="text-lg font-bold">Pending Approvals</h2>
        <p className="text-xs text-white/55 mt-1">
          These items are waiting for the Super Admin to publish them to the storefront.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-white/50">Loading...</p>
      ) : pendingCount === 0 ? (
        <p className="text-sm text-white/50">Nothing is waiting for approval right now.</p>
      ) : (
        <>
          {pendingCategories.length > 0 && (
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-3">Categories</p>
              <div className="grid gap-3 lg:grid-cols-2">
                {pendingCategories.map((c) => (
                  <Row key={c.$id} image={c.image} title={c.name} meta={c.tagline} status={c.status} />
                ))}
              </div>
            </div>
          )}

          {pendingProducts.length > 0 && (
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-3">Products</p>
              <div className="grid gap-3 lg:grid-cols-2">
                {pendingProducts.map((p) => (
                  <Row
                    key={p.$id}
                    image={p.image}
                    title={p.name}
                    meta={`${getCategoryName(p.categoryId)} · $${Number(p.price).toFixed(2)}`}
                    status={p.status}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}