import { useMemo } from 'react';
import {
  Activity,
  BarChart3,
  Database,
  Leaf,
  Package,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';
import { WEEKLY_VOLUME } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';

export default function DashboardPage() {
  const {
    listings,
    ngos,
    auditLogs,
    dbHealth,
    currentUser,
    stats,
    advanceDeliveryStatus,
    refreshData,
  } = useFoodRescue();

  const categoryBreakdown = useMemo(() => {
    const totals = {};
    for (const item of listings) {
      totals[item.category] = (totals[item.category] || 0) + Number(item.quantityKg || 0);
    }
    const maxVal = Math.max(1, ...Object.values(totals));
    return Object.entries(totals).map(([name, kg]) => ({
      name,
      kg,
      pct: Math.round((kg / maxVal) * 100),
    }));
  }, [listings]);

  const maxWeeklyKg = Math.max(...WEEKLY_VOLUME.map((d) => d.rescuedKg));
  const isConnected = Boolean(dbHealth?.ok);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Command &amp; Analytics
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            Operations Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Active workspace:{' '}
            <strong className="text-slate-900">
              {currentUser ? `${currentUser.organization} (${currentUser.role})` : 'Guest View'}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              isConnected
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            <Database className="h-4 w-4" />
            <span>
              {isConnected
                ? `Connected · ${dbHealth.database} (${dbHealth.container} · ${dbHealth.schema})`
                : 'Backend API Disconnected'}
            </span>
          </div>

          <button
            type="button"
            onClick={refreshData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync Oracle
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Total Rescued</span>
            <Leaf className="h-4 w-4 text-emerald-700" />
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-slate-900">
            {stats.totalKg} kg
          </div>
          <p className="mt-1 text-xs text-emerald-700 font-medium">Live Oracle SUM(quantity_kg)</p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Active Transit</span>
            <TrendingUp className="h-4 w-4 text-sky-700" />
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-slate-900">
            {stats.activeTransitCount} Batches
          </div>
          <p className="mt-1 text-xs text-slate-500">Claimed &amp; en route to shelters</p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Completed Handovers</span>
            <Package className="h-4 w-4 text-amber-700" />
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-slate-900">
            {stats.deliveredCount} / {listings.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">{stats.totalMeals} total meals accounted</p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Verified NGOs</span>
            <Users className="h-4 w-4 text-emerald-800" />
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-slate-900">
            {ngos.length} Shelters
          </div>
          <p className="mt-1 text-xs text-slate-500">Loaded from PARTNER_NGOS</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Weekly Surplus Volume Recovered (kg)
              </h2>
              <p className="text-xs text-slate-500">Daily weight across partner kitchens</p>
            </div>
            <BarChart3 className="h-5 w-5 text-emerald-700" />
          </div>

          <div className="mt-6 grid grid-cols-7 items-end gap-3 h-48 pt-4">
            {WEEKLY_VOLUME.map((bar) => {
              const heightPct = Math.round((bar.rescuedKg / maxWeeklyKg) * 100);
              return (
                <div key={bar.day} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-600">
                    {bar.rescuedKg}
                  </span>
                  <div className="relative flex w-full max-w-[40px] flex-1 items-end rounded-lg bg-stone-100 p-1">
                    <div
                      className="w-full rounded-md bg-emerald-800 transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-600">{bar.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
          <h2 className="font-display text-base font-bold text-slate-900">
            Current Batches by Food Category
          </h2>
          <p className="text-xs text-slate-500">Distribution by kilogram volume</p>

          <div className="mt-6 space-y-4">
            {categoryBreakdown.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{cat.name}</span>
                  <span className="font-mono text-slate-600">{cat.kg} kg</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
                  <div
                    className="h-full rounded-full bg-amber-600"
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-stone-200 bg-[#FAF9F5] p-3.5 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              Active Oracle SQL*Plus Schema Tables
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              USERS · PARTNER_NGOS · FOOD_LISTINGS · RESCUE_AUDIT_LOGS
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white shadow-2xs overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Batch Audit &amp; Status Ledger
          </h2>
          <span className="font-mono text-xs text-slate-500">{listings.length} RECORDS</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF9F5] text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3">Batch ID</th>
                <th className="px-6 py-3">Surplus Food</th>
                <th className="px-6 py-3">Donor</th>
                <th className="px-6 py-3">Volume</th>
                <th className="px-6 py-3">Recipient NGO</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {listings.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/80">
                  <td className="px-6 py-3.5 font-mono text-xs font-semibold text-slate-600">
                    {item.id}
                  </td>
                  <td className="px-6 py-3.5 font-medium text-slate-900 max-w-xs truncate">
                    {item.title}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-slate-600">{item.donorName}</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-slate-700">
                    {item.quantityKg} kg
                  </td>
                  <td className="px-6 py-3.5 text-xs text-slate-700">
                    {item.claimedBy || '—'}
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    {item.status === 'Claimed' && (
                      <button
                        type="button"
                        onClick={() => advanceDeliveryStatus(item.id, 'In Transit')}
                        className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                      >
                        Dispatch
                      </button>
                    )}
                    {item.status === 'In Transit' && (
                      <button
                        type="button"
                        onClick={() => advanceDeliveryStatus(item.id, 'Delivered')}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                      >
                        Complete
                      </button>
                    )}
                    {(item.status === 'Available' || item.status === 'Delivered') && (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {auditLogs.length > 0 && (
        <div className="rounded-2xl border border-stone-200 bg-white shadow-2xs overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-700" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Oracle PL/SQL Trigger Audit Trail (RESCUE_AUDIT_LOGS)
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500">AUTO-LOGGED BY TRIGGER</span>
          </div>
          <div className="divide-y divide-stone-100">
            {auditLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono font-semibold text-emerald-800">{log.batchCode}</span>
                  <span className="text-slate-700">{log.note}</span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  Actor: {log.actorName || 'System'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
