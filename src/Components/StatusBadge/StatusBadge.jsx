export default function StatusBadge({ status }) {
  const published = status === "published";
  return (
    <span
      className={`inline-block rounded-md border px-2.5 py-1 text-[10px] font-semibold ${
        published
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
          : "border-amber-500/40 bg-amber-500/10 text-amber-400"
      }`}
    >
      {published ? "Published" : "Pending Approval"}
    </span>
  );
}