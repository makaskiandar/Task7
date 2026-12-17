import { useRef, useState } from "react";
import { CirclePlus } from "lucide-react";
import { useCatalog } from "../../../context/CatalogContext/CatalogContext";
import { uploadImage } from "../../../lib/appwrite";
import { presetImages } from "../../../data/presetImages";
import StatusBadge from "../../../Components/StatusBadge/StatusBadge";
import { cardClass, labelClass, inputClass, fileClass, primaryBtn } from "../../../Components/adminStyles";

export default function Category() {
const { categories, products, addCategory, importStarterCatalog, countProducts, loading } = useCatalog();
  const [form, setForm] = useState({ name: "", tagline: "", preset: presetImages[0].url });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const fileRef = useRef(null);
  const [importing, setImporting] = useState(false);
const [importError, setImportError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const image = file ? await uploadImage(file) : form.preset;
      await addCategory({ name: form.name.trim(), tagline: form.tagline.trim(), image });

      setForm({ name: "", tagline: "", preset: presetImages[0].url });
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      setMessage({ type: "ok", text: "Category created and sent to Pending Approvals." });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };
const handleImport = async () => {
  setImporting(true);
  setImportError("");
  try {
    await importStarterCatalog();
  } catch (err) {
    setImportError(err.message);
  } finally {
    setImporting(false);
  }
};
  return (
    <>
    {!loading && categories.length === 0 && products.length === 0 && (
  <section className={`${cardClass} border-[#e8c566]/30 p-6 flex flex-wrap items-center justify-between gap-4`}>
    <div>
      <h2 className="text-base font-bold">Your catalog is empty</h2>
      <p className="text-xs text-white/55 mt-1">
        Import the 4 categories and 16 products from the storefront into Appwrite. This is a one-time step.
      </p>
      {importError && <p className="text-xs text-rose-400 mt-2">{importError}</p>}
    </div>
    <button onClick={handleImport} disabled={importing} className={primaryBtn}>
      {importing ? "Importing..." : "Import Starter Catalog"}
    </button>
  </section>
)}
      {/* Create form */}
      <section className={`${cardClass} border-[#3a3668]/60 p-8`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Create New Category</h2>
            <p className="text-xs text-white/55 mt-1">
              New categories are sent to Pending Approvals until Super Admin publishes them.
            </p>
          </div>
          <span className="rounded-full border border-[#e8c566]/40 bg-[#e8c566]/10 px-3 py-1.5 text-[11px] text-[#e8c566]">
            Requires Super Admin Approval
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Category Name *</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Bridal Glow, Luxury Fragrances"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Short Tagline *</label>
              <input
                required
                name="tagline"
                value={form.tagline}
                onChange={handleChange}
                placeholder="e.g., Velvety couture essentials"
                className={inputClass}
              />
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
              <label className={labelClass}>Or Upload Custom Circle Icon (Optional)</label>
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
              {saving ? "Creating..." : "Create Category"}
            </button>
          </div>
        </form>
      </section>

      {/* All categories */}
      <section className={`${cardClass} p-6`}>
        <h2 className="text-lg font-bold">All Categories</h2>

        {loading ? (
          <p className="text-sm text-white/50 mt-6">Loading...</p>
        ) : categories.length === 0 ? (
          <p className="text-sm text-white/50 mt-6">No categories yet. Create your first one above.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mt-5">
            {categories.map((cat) => (
              <div
                key={cat.$id}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0b0c17] p-4"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#b8923a]/70 bg-[#15151f]"
                />
                <div className="min-w-0">
                  <p className="font-semibold truncate">{cat.name}</p>
                  <p className="text-xs text-white/50 mt-0.5">{countProducts(cat.$id)} products</p>
                  <div className="mt-2">
                    <StatusBadge status={cat.status} />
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