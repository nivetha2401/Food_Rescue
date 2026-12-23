import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Leaf,
  PackageCheck,
  Truck,
  Users,
  Sparkles,
  Building2,
} from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';
import ListingCard from '../components/ListingCard';
import ClaimModal from '../components/ClaimModal';
import DetailDrawer from '../components/DetailDrawer';

export default function HomePage() {
  const { listings, stats } = useFoodRescue();
  const [claimTarget, setClaimTarget] = useState(null);
  const [detailTarget, setDetailTarget] = useState(null);

  const featured = listings.slice(0, 3);

  const kpis = [
    {
      label: 'Surplus Food Tracked',
      value: `${stats.totalKg} kg`,
      sub: 'Across active & completed batches',
      icon: Leaf,
      tone: 'text-emerald-800 bg-emerald-100/80',
    },
    {
      label: 'Estimated Meals Saved',
      value: stats.totalMeals.toLocaleString(),
      sub: 'Redirected to partner shelters',
      icon: PackageCheck,
      tone: 'text-amber-800 bg-amber-100/80',
    },
    {
      label: 'Available Right Now',
      value: `${stats.availableCount} Batches`,
      sub: 'Ready for immediate NGO claim',
      icon: Clock,
      tone: 'text-rose-800 bg-rose-100/80',
    },
    {
      label: 'CO₂ Emissions Avoided',
      value: `${stats.co2SavedKg} kg`,
      sub: 'Prevented landfill methane',
      icon: Sparkles,
      tone: 'text-sky-800 bg-sky-100/80',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Donors List Surplus Safely',
      desc: 'Hotels, corporate cafeterias, supermarkets, and events log edible surplus with storage condition, quantity, and pickup window.',
      icon: Building2,
    },
    {
      num: '02',
      title: 'Verified NGOs Claim in Real Time',
      desc: 'Community kitchens and shelters filter by dietary type and proximity, claiming batches before expiry.',
      icon: Users,
    },
    {
      num: '03',
      title: 'Volunteers Complete Last-Mile Delivery',
      desc: 'Fleet drivers pick up, track chain-of-custody status, and confirm safe handover at the shelter.',
      icon: Truck,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-[#F2F6F3] via-[#FAF9F5] to-[#FAF9F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Citywide Surplus Recovery · {stats.availableCount} Active Batches
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Redirect surplus food to{' '}
                <span className="text-emerald-800 underline decoration-amber-400/70 decoration-4 underline-offset-4">
                  communities in need
                </span>{' '}
                before it spoils.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                The <strong>Food Rescue Management System</strong> connects commercial kitchens,
                supermarkets, and event venues with verified NGOs and volunteer drivers through a
                single, accountable logistics board.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/rescues"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 transition-colors"
                >
                  <span>Browse Live Rescues</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/donate"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs hover:border-emerald-700 hover:text-emerald-900 transition-colors"
                >
                  <span>Donate Surplus Food</span>
                </Link>
              </div>
            </div>

            {/* Right Live Dispatch Summary Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-emerald-950/5">
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                      Dispatch Snapshot
                    </p>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Today&apos;s Active Pipeline
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800">
                    LIVE
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {listings.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDetailTarget(item)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F5] p-3 text-left transition-colors hover:border-emerald-300 hover:bg-white"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-slate-500">
                            {item.id}
                          </span>
                          <span className="truncate text-sm font-semibold text-slate-900">
                            {item.donorName}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-600">
                          {item.quantityKg} kg · {item.area}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          item.status === 'Available'
                            ? 'bg-emerald-100 text-emerald-900'
                            : item.status === 'In Transit'
                            ? 'bg-sky-100 text-sky-900'
                            : item.status === 'Claimed'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </button>
                  ))}
                </div>

                <Link
                  to="/logistics"
                  className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 py-2.5 text-xs font-semibold text-slate-700 hover:bg-stone-200 transition-colors"
                >
                  <span>Open Volunteer Logistics Board</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {kpi.label}
                    </span>
                    <div className={`rounded-xl p-2 ${kpi.tone}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {kpi.value}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{kpi.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Workflow Architecture
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            End-to-End Rescue in Three Accountable Steps
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-amber-700">{step.num}</span>
                  <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Surplus Feed */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Recent Submissions
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Featured Surplus Food Batches
            </h2>
          </div>
          <Link
            to="/rescues"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            <span>View all {listings.length} batches</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              onClaim={setClaimTarget}
              onView={setDetailTarget}
            />
          ))}
        </div>
      </section>

      <ClaimModal item={claimTarget} onClose={() => setClaimTarget(null)} />
      <DetailDrawer
        item={detailTarget}
        onClose={() => setDetailTarget(null)}
        onClaim={setClaimTarget}
      />
    </div>
  );
}
