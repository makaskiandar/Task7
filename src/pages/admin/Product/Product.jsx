import { useRef, useState } from "react";
import { CirclePlus } from "lucide-react";
import { useCatalog } from "../../../context/CatalogContext/CatalogContext";
import { uploadImage } from "../../../lib/appwrite";
import { presetImages } from "../../../data/presetImages";
import StatusBadge from "../../../Components/StatusBadge/StatusBadge";
import { cardClass, labelClass, inputClass, fileClass, primaryBtn } from "../../../Components/adminStyles";

const emptyForm = {
  name: "",
  subtitle: "",
  price: "",
  categoryId: "",
  preset: presetImages[0].url,
};

export default function Product() {
  const { categories, products, addProduct, getCategoryName, loading } = useCatalog();

  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const fileRef = useRef(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const image = file ? await uploadImage(file) : form.preset;
      await addProduct({
        name: form.name.trim(),
        subtitle: form.subtitle.trim(),
        price: parseFloat(form.price),
        categoryId: form.categoryId,
        image,
      });

      setForm(emptyForm);
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      setMessage({ type: "ok", text: "Product created and sent to Pending Approvals." });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className={`${cardClass} border-[#3a3668]/60 p-8`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Create New Product</h2>
            <p className="text-xs text-white/55 mt-1">
              New products are sent to Pending Approvals until Super Admin publishes them.
            </p>
          </div>
          <span className="rounded-full border border-[#e8c566]/40 bg-[#e8c566]/10 px-3 py-1.5 text-[11px] text-[#e8c566]">
            Requires Super Admin Approval
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Product Name *</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Rouge Noir Velvet Lipstick"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Subtitle *</label>
              <input
                required
                name="subtitle"
                value={form.subtitle}
                onChange={handleChange}
                placeholder="e.g., Velvet Matte Lipstick"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Price (USD) *</label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g., 64.00"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Category *</label>
              <select
                required
                name="categoryId"
                value={form.categoryId}
                onChange={handleChange}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="">Select a category</option>
                {categories.map((c) => (
                  <option key={c.$id} value={c.$id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Choose MAHI Studio Visual</label>
              <select
                name="preset"
                value={form.preset}
                onChange={handleChange}
                className={`${inputClass} cursor-pointer`}
              >
                {presetImages.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Or Upload Product Image (Optional)</label>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0] || null)}
                className={fileClass}
              />
            </div>
          </div>

          {message && (
            <p className={`text-xs ${message.type === "ok" ? "text-emerald-400" : "text-rose-400"}`}>
              {message.text}
            </p>
          )}

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className={primaryBtn}>
              <CirclePlus size={16} />
              {saving ? "Creating..." : "Create Product"}
            </button>
          </div>
        </form>
      </section>

      <section className={`${cardClass} p-6`}>
        <h2 className="text-lg font-bold">All Products</h2>

        {loading ? (
          <p className="text-sm text-white/50 mt-6">Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-sm text-white/50 mt-6">No products yet. Create your first one above.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mt-5">
            {products.map((p) => (
              <div key={p.$id} className="rounded-2xl border border-white/10 bg-[#0b0c17] overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full aspect-[4/3] object-cover bg-[#15151f]" />
                <div className="p-4">
                  <p className="text-[11px] text-white/45">{getCategoryName(p.categoryId)}</p>
                  <p className="font-semibold mt-1 leading-snug">{p.name}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-bold text-[#e8c566]">${Number(p.price).toFixed(2)}</span>
                    <StatusBadge status={p.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}