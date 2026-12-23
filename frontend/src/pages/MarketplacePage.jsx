import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';
import ListingCard from '../components/ListingCard';
import ClaimModal from '../components/ClaimModal';
import DetailDrawer from '../components/DetailDrawer';

const CATEGORIES = ['All', 'Cooked Meals', 'Fresh Produce', 'Bakery', 'Dairy & Packaged'];
const STATUSES = ['All', 'Available', 'Claimed', 'In Transit', 'Delivered'];
const DIETARY = ['All', 'Vegetarian', 'Vegan', 'Non-Vegetarian'];

export default function MarketplacePage() {
  const { listings, resetDemoData } = useFoodRescue();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [dietary, setDietary] = useState('All');
  const [urgentOnly, setUrgentOnly] = useState(false);

  const [claimTarget, setClaimTarget] = useState(null);
  const [detailTarget, setDetailTarget] = useState(null);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.donorName.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);

      const matchesCategory = category === 'All' || item.category === category;
      const matchesStatus = status === 'All' || item.status === status;
      const matchesDietary = dietary === 'All' || item.dietary === dietary;
      const matchesUrgent = !urgentOnly || item.hoursRemaining <= 2.5;

      return (
        matchesQuery && matchesCategory && matchesStatus && matchesDietary && matchesUrgent
      );
    });
  }, [listings, search, category, status, dietary, urgentOnly]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setStatus('All');
    setDietary('All');
    setUrgentOnly(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Surplus Food Feed
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            Live Food Rescue Marketplace
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Filter active surplus batches by food category, dietary preference, and pickup urgency.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Sample Batches
        </button>
      </div>

      {/* Filter Bar */}
      <div className="mt-7 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search food, donor, area, or batch ID (e.g. FR-1042)..."
              className="w-full rounded-xl border border-stone-300 bg-[#FAF9F5] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-700 focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-700 focus:outline-none"
            >
              {DIETARY.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Dietary' : d}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-700 focus:outline-none"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Statuses' : s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={urgentOnly}
                onChange={(e) => setUrgentOnly(e.target.checked)}
                className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
              />
              <span>Expiring Soon (&le; 2.5 hrs)</span>
            </label>
            <span className="text-xs text-slate-400">|</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
              <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-700" />
              Showing <strong>{filtered.length}</strong> of {listings.length} batches
            </span>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-emerald-800 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <h3 className="font-display text-lg font-bold text-slate-900">
            No matching surplus batches
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search filters or check back for newly posted donations.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Show All Batches
          </button>
        </div>
      ) : (
        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              onClaim={setClaimTarget}
              onView={setDetailTarget}
            />
          ))}
        </div>
      )}

      <ClaimModal item={claimTarget} onClose={() => setClaimTarget(null)} />
      <DetailDrawer
        item={detailTarget}
        onClose={() => setDetailTarget(null)}
        onClaim={setClaimTarget}
      />
    </div>
  );
}
