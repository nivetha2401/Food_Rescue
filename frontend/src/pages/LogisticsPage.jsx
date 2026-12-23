import { useState } from 'react';
import { Truck, MapPin, CheckCircle2, Clock, ArrowRight, UserCheck } from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';
import { StatusBadge } from '../components/StatusBadge';

export default function LogisticsPage() {
  const { listings, advanceDeliveryStatus } = useFoodRescue();
  const [filter, setFilter] = useState('Active');

  const missions = listings.filter((item) => {
    if (filter === 'Active') {
      return item.status === 'Claimed' || item.status === 'In Transit';
    }
    if (filter === 'Delivered') {
      return item.status === 'Delivered';
    }
    return item.status !== 'Available';
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Last-Mile Dispatch
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            Volunteer Fleet &amp; Pickup Board
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Track claimed food batches from donor loading bays through volunteer transit to shelter
            handover.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1">
          {['Active', 'Delivered', 'All Missions'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab
                  ? 'bg-emerald-900 text-white'
                  : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {missions.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <Truck className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
            No missions in this view
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Claim an available batch in the Live Rescues marketplace to dispatch a pickup mission.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {missions.map((mission) => {
            const canStartTransit = mission.status === 'Claimed';
            const canComplete = mission.status === 'In Transit';

            return (
              <div
                key={mission.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        {mission.id}
                      </span>
                      <StatusBadge status={mission.status} />
                      <span className="text-xs font-medium text-slate-500">
                        {mission.quantityKg} kg · {mission.estimatedMeals} meals
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      {mission.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    {canStartTransit && (
                      <button
                        type="button"
                        onClick={() => advanceDeliveryStatus(mission.id, 'In Transit')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 transition-colors"
                      >
                        <Truck className="h-3.5 w-3.5" />
                        Confirm Pickup (In Transit)
                      </button>
                    )}

                    {canComplete && (
                      <button
                        type="button"
                        onClick={() => advanceDeliveryStatus(mission.id, 'Delivered')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Mark Delivered
                      </button>
                    )}

                    {mission.status === 'Delivered' && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Handover Verified
                      </span>
                    )}
                  </div>
                </div>

                {/* Route Strip */}
                <div className="mt-4 grid gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F5] p-4 md:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Pickup Origin
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{mission.donorName}</p>
                    <p className="mt-0.5 flex items-start gap-1 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-600 mt-0.5" />
                      <span>{mission.pickupAddress}</span>
                    </p>
                  </div>

                  <div className="flex flex-col justify-center">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Drop-Off Recipient
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-emerald-900">
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-700" />
                      {mission.claimedBy}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      Window: {mission.pickupWindow}
                    </p>
                  </div>

                  <div className="flex flex-col justify-center">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Volunteer &amp; Handling
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <UserCheck className="h-3.5 w-3.5 text-sky-700" />
                      {mission.volunteerName || 'Fleet Volunteer'}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{mission.storage}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
