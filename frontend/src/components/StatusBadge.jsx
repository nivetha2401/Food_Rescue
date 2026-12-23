export function StatusBadge({ status }) {
  const styles = {
    Available: 'bg-emerald-50 text-emerald-800 border-emerald-200 ring-emerald-600/20',
    Claimed: 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
    'In Transit': 'bg-sky-50 text-sky-800 border-sky-200 ring-sky-600/20',
    Delivered: 'bg-slate-100 text-slate-700 border-slate-200 ring-slate-500/20',
  };

  const dotColors = {
    Available: 'bg-emerald-600',
    Claimed: 'bg-amber-500',
    'In Transit': 'bg-sky-600',
    Delivered: 'bg-slate-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        styles[status] || styles.Available
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[status] || dotColors.Available}`} />
      {status}
    </span>
  );
}

export function UrgencyBadge({ hoursRemaining, status }) {
  if (status === 'Delivered') return null;

  const isCritical = hoursRemaining <= 2.5;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
        isCritical
          ? 'bg-rose-50 text-rose-700 border border-rose-200'
          : 'bg-stone-100 text-stone-700 border border-stone-200'
      }`}
    >
      {isCritical ? 'URGENT' : 'WINDOW'} · {hoursRemaining}h left
    </span>
  );
}
