import { X, CheckCircle2, MapPin, Clock, Thermometer, ShieldCheck, Truck } from 'lucide-react';
import { StatusBadge, UrgencyBadge } from './StatusBadge';
import { useFoodRescue } from '../context/FoodRescueContext';

const STEPS = ['Available', 'Claimed', 'In Transit', 'Delivered'];

export default function DetailDrawer({ item, onClose, onClaim }) {
  const { advanceDeliveryStatus } = useFoodRescue();

  if (!item) return null;

  const currentIdx = STEPS.indexOf(item.status);
  const nextStatus =
    item.status === 'Claimed'
      ? 'In Transit'
      : item.status === 'In Transit'
      ? 'Delivered'
      : null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-stone-200 bg-white p-6 shadow-2xl">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-slate-500">{item.id}</span>
                <StatusBadge status={item.status} />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{item.title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-stone-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Progress Stepper */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Chain of Custody
            </p>
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {STEPS.map((step, idx) => {
                const done = idx <= currentIdx;
                return (
                  <div key={step} className="space-y-1.5">
                    <div
                      className={`h-1.5 rounded-full ${
                        done ? 'bg-emerald-700' : 'bg-stone-200'
                      }`}
                    />
                    <p
                      className={`text-[11px] font-medium ${
                        done ? 'text-emerald-900 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Meta Details */}
          <div className="mt-6 space-y-3 rounded-2xl border border-stone-200 bg-[#FAF9F5] p-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Donor</span>
              <span className="font-semibold text-slate-900">{item.donorName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Volume</span>
              <span className="font-semibold text-slate-900">
                {item.quantityKg} kg ({item.estimatedMeals} meals)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Storage</span>
              <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                <Thermometer className="h-3.5 w-3.5 text-amber-600" />
                {item.storage}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Pickup Window</span>
              <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                <Clock className="h-3.5 w-3.5 text-slate-500" />
                {item.pickupWindow}
              </span>
            </div>
            <div className="pt-2 border-t border-stone-200/80">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pickup Address
              </span>
              <p className="mt-1 flex items-start gap-1.5 text-slate-800">
                <MapPin className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                <span>{item.pickupAddress}</span>
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <UrgencyBadge hoursRemaining={item.hoursRemaining} status={item.status} />
            {item.hygieneVerified && (
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Hygiene Checklist Passed
              </span>
            )}
          </div>

          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Handling Notes
            </h4>
            <p className="mt-1.5 rounded-xl border border-stone-200 bg-white p-3 text-sm text-slate-700 leading-relaxed">
              {item.notes}
            </p>
          </div>

          {item.claimedBy && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
              <div className="font-semibold">Assigned Recipient: {item.claimedBy}</div>
              <div className="mt-1 text-xs text-amber-800">
                Volunteer Lead: {item.volunteerName || 'Pending dispatch'}
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="mt-6 flex gap-3 border-t border-stone-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-stone-50"
          >
            Close
          </button>

          {item.status === 'Available' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onClaim(item);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4" />
              Claim This Batch
            </button>
          )}

          {nextStatus && (
            <button
              type="button"
              onClick={() => {
                advanceDeliveryStatus(item.id, nextStatus);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
            >
              <Truck className="h-4 w-4" />
              Mark "{nextStatus}"
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
