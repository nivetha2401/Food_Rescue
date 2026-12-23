import { MapPin, Clock, Utensils, Thermometer, ShieldCheck, ArrowRight } from 'lucide-react';
import { StatusBadge, UrgencyBadge } from './StatusBadge';

export default function ListingCard({ item, onClaim, onView }) {
  const isAvailable = item.status === 'Available';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
      <div>
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-slate-500">{item.id}</span>
            <span className="rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-slate-700">
              {item.category}
            </span>
          </div>
          <StatusBadge status={item.status} />
        </div>

        {/* Title & Donor */}
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
          {item.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-600">
          <span className="font-semibold text-emerald-900">{item.donorName}</span>
          <span>·</span>
          <span>{item.donorType}</span>
          {item.hygieneVerified && (
            <span
              className="inline-flex items-center gap-0.5 text-emerald-700 font-medium"
              title="Hygiene checklist verified"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          )}
        </div>

        {/* Urgency & Dietary Badges */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <UrgencyBadge hoursRemaining={item.hoursRemaining} status={item.status} />
          <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
            {item.dietary}
          </span>
        </div>

        {/* Key Specs Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#FAF9F5] p-3 text-xs border border-stone-200/70">
          <div className="flex items-center gap-2 text-slate-700">
            <Utensils className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span>
              <strong className="font-semibold text-slate-900">{item.quantityKg} kg</strong> (~
              {item.estimatedMeals} meals)
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Thermometer className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span className="truncate">{item.storage}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Clock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
            <span className="truncate">{item.pickupWindow}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-600" />
            <span className="truncate">{item.area}</span>
          </div>
        </div>

        {item.claimedBy && (
          <div className="mt-3 rounded-lg bg-amber-50/70 border border-amber-200/80 px-3 py-2 text-xs text-amber-950">
            Claimed by <strong>{item.claimedBy}</strong>
            {item.volunteerName ? ` · Driver: ${item.volunteerName}` : ''}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center gap-2.5 pt-3 border-t border-stone-100">
        <button
          type="button"
          onClick={() => onView(item)}
          className="flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50 transition-colors"
        >
          View Details
        </button>

        {isAvailable ? (
          <button
            type="button"
            onClick={() => onClaim(item)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-900 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
          >
            <span>Claim Batch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onView(item)}
            className="flex-1 rounded-xl bg-stone-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-stone-200 transition-colors"
          >
            Track Status
          </button>
        )}
      </div>
    </article>
  );
}
