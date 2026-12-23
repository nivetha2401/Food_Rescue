import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Utensils, Clock, MapPin, Thermometer } from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';

export default function DonatePage() {
  const { currentUser, addListing } = useFoodRescue();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: '',
    category: 'Cooked Meals',
    dietary: 'Vegetarian',
    quantityKg: 25,
    estimatedMeals: 65,
    storage: 'Hot (65°C Insulated)',
    donorName: currentUser?.role === 'Donor' ? currentUser.organization : 'Grand Plaza Kitchen',
    donorType: 'Hotel / Catering',
    area: 'Adyar, Chennai',
    pickupAddress: '',
    pickupWindow: '2:00 PM – 4:30 PM',
    hoursRemaining: 3.5,
    notes: '',
    hygieneVerified: true,
  });

  const handleChange = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'quantityKg') {
        next.estimatedMeals = Math.max(1, Math.round(Number(value || 0) * 2.5));
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.hygieneVerified) return;
    setSubmitting(true);
    try {
      await addListing(form);
      navigate('/rescues');
    } catch {
      // toast displays error
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Donor Intake Form
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
          Donate Surplus Food Batch
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Log surplus meals or fresh ingredients directly into the Oracle database for instant
          visibility to verified shelters.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs"
        >
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              1. Food Batch Details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Batch Title / Menu Description *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="e.g., Freshly Packed Veg Pulao, Dal Tadka & Chapati Trays"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                >
                  <option>Cooked Meals</option>
                  <option>Fresh Produce</option>
                  <option>Bakery</option>
                  <option>Dairy & Packaged</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Dietary Type
                </label>
                <select
                  value={form.dietary}
                  onChange={(e) => handleChange('dietary', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                >
                  <option>Vegetarian</option>
                  <option>Vegan</option>
                  <option>Non-Vegetarian</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Net Weight (kg) *
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  required
                  value={form.quantityKg}
                  onChange={(e) => handleChange('quantityKg', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Estimated Meals
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.estimatedMeals}
                  onChange={(e) => handleChange('estimatedMeals', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Storage Condition
                </label>
                <select
                  value={form.storage}
                  onChange={(e) => handleChange('storage', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                >
                  <option>Hot (65°C Insulated)</option>
                  <option>Chilled (4°C)</option>
                  <option>Ambient (Sealed Crates)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Safe Consumption Window (hrs)
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="48"
                  value={form.hoursRemaining}
                  onChange={(e) => handleChange('hoursRemaining', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              2. Pickup &amp; Donor Location
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Organization / Donor Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.donorName}
                  onChange={(e) => handleChange('donorName', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Donor Type
                </label>
                <select
                  value={form.donorType}
                  onChange={(e) => handleChange('donorType', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                >
                  <option>Hotel / Catering</option>
                  <option>Corporate Cafeteria</option>
                  <option>Supermarket</option>
                  <option>Bakery Chain</option>
                  <option>Event Venue</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Locality / Area *
                </label>
                <input
                  type="text"
                  required
                  value={form.area}
                  onChange={(e) => handleChange('area', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Pickup Time Window *
                </label>
                <input
                  type="text"
                  required
                  value={form.pickupWindow}
                  onChange={(e) => handleChange('pickupWindow', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Exact Loading / Pickup Address *
                </label>
                <input
                  type="text"
                  required
                  value={form.pickupAddress}
                  onChange={(e) => handleChange('pickupAddress', e.target.value)}
                  placeholder="Gate number, floor, dock instructions..."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Packaging &amp; Allergen Notes
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="Contain allergens (nuts/dairy), container return info, etc."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                required
                checked={form.hygieneVerified}
                onChange={(e) => handleChange('hygieneVerified', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-emerald-400 text-emerald-700"
              />
              <span className="text-xs leading-relaxed text-emerald-950">
                <strong>Food Safety Declaration:</strong> I confirm this surplus food has been kept
                untouched, properly covered, and maintained within safe temperature limits for
                community redistribution.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 transition-colors disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {submitting ? 'Saving to Oracle DB...' : 'Publish Batch to Live Rescue Marketplace'}
          </button>
        </form>

        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Live Listing Preview
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                  Available
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                {form.title || 'Your Surplus Food Title Appears Here'}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                <span className="font-semibold text-emerald-900">{form.donorName}</span>
                <span>·</span>
                <span>{form.donorType}</span>
                {form.hygieneVerified && (
                  <span className="inline-flex items-center gap-0.5 text-emerald-700 font-medium">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                )}
              </p>

              <div className="mt-3 flex gap-2">
                <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  {form.category}
                </span>
                <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  {form.dietary}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-stone-200/70 bg-[#FAF9F5] p-3 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <Utensils className="h-3.5 w-3.5 text-emerald-700" />
                  <span>
                    <strong>{form.quantityKg || 0} kg</strong> (~{form.estimatedMeals || 0} meals)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Thermometer className="h-3.5 w-3.5 text-amber-600" />
                  <span className="truncate">{form.storage}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  <span className="truncate">{form.pickupWindow}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-rose-600" />
                  <span className="truncate">{form.area || 'Area'}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-[#F2F6F3] p-5 text-xs leading-relaxed text-slate-700">
              <strong className="text-emerald-950">Connected to Oracle 21c XE:</strong> Submitting
              this form executes <code className="font-mono text-emerald-900">INSERT INTO FOOD_LISTINGS</code>{' '}
              and fires <code className="font-mono text-emerald-900">TRG_FOOD_LISTINGS_AUDIT</code>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
