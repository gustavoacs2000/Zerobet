export function StatCard({
  label,
  value,
  tone = "calm"
}: {
  label: string;
  value: string;
  tone?: "calm" | "coral" | "sun";
}) {
  const toneClass = {
    calm: "border-calm/20 bg-calm-soft text-calm",
    coral: "border-coral/20 bg-coral/10 text-coral",
    sun: "border-sun/30 bg-sun/20 text-ink"
  }[tone];

  return (
    <div className={`rounded-lg border p-4 ${toneClass}`}>
      <p className="text-xs font-semibold uppercase tracking-wide">{label}</p>
      <p className="mt-2 text-2xl font-bold leading-none">{value}</p>
    </div>
  );
}
