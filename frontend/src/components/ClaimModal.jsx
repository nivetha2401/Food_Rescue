import { useState } from 'react';
import { X, CheckCircle2, MapPin, Clock, Package } from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';

export default function ClaimModal({ item, onClose }) {
  const { ngos, currentUser, claimListing } = useFoodRescue();
  const [selectedNgo, setSelectedNgo] = useState(
    currentUser?.role === 'NGO' ? currentUser.organization : ngos[0]?.name || ''
  );
  const [volunteerName, setVolunteerName] = useState('Arjun Krishnan');
  const [submitting, setSubmitting] = useState(false);

  if (!item) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await claimListing(item.id, selectedNgo, volunteerName);
      onClose();
    } catch {
      // toast displays error
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-700">{item.id}</span>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
              Confirm Food Rescue Claim
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-stone-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-stone-200 bg-[#FAF9F5] p-4 space-y-2 text-sm">
          <div className="font-semibold text-slate-900">{item.title}</div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <Package className="h-3.5 w-3.5 text-emerald-700" />
              {item.quantityKg} kg ({item.estimatedMeals} meals)
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-amber-600" />
              {item.pickupWindow}
            </span>
          </div>
          <div className="flex items-start gap-1.5 text-xs text-slate-600 pt-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-600 mt-0.5" />
            <span>{item.pickupAddress}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Receiving NGO / Shelter
            </label>
            <select
              value={selectedNgo}
              onChange={(e) => setSelectedNgo(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              required
            >
              {ngos.map((ngo) => (
                <option key={ngo.id} value={ngo.name}>
                  {ngo.name} ({ngo.area} · Cap {ngo.capacityMeals} meals)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Assign Volunteer / Pickup Lead
            </label>
            <input
              type="text"
              value={volunteerName}
              onChange={(e) => setVolunteerName(e.target.value)}
              placeholder="e.g., Arjun Krishnan or Self-Pickup"
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              {submitting ? 'Saving to Oracle...' : 'Confirm Claim & Dispatch'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
