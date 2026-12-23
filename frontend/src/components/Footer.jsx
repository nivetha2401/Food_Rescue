import { Link } from 'react-router-dom';
import { Leaf, Database, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white mt-16">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-emerald-100">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold text-slate-900">
                Food Rescue Management System
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Coordinating surplus food recovery from hotels, corporate cafeterias, supermarkets, and
              events to verified community kitchens before spoilage.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 font-medium text-slate-700">
                <Database className="h-3.5 w-3.5 text-emerald-700" />
                Oracle SQL*Plus Backend Ready
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 font-medium text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                Food Safety & Hygiene Verified
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/rescues" className="hover:text-emerald-800 transition-colors">
                  Live Surplus Marketplace
                </Link>
              </li>
              <li>
                <Link to="/donate" className="hover:text-emerald-800 transition-colors">
                  Post Surplus Donation
                </Link>
              </li>
              <li>
                <Link to="/logistics" className="hover:text-emerald-800 transition-colors">
                  Volunteer Fleet Board
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-emerald-800 transition-colors">
                  Operations & Impact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900">Access</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/login" className="hover:text-emerald-800 transition-colors">
                  Donor / NGO Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-800 transition-colors">
                  Register Organization
                </Link>
              </li>
              <li className="text-xs text-slate-400 pt-2">
                Dispatch Helpline: +91 44 2815 9000
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-stone-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 Food Rescue Management System. Built for zero-waste community logistics.</p>
          <p className="font-mono text-[11px] text-slate-400">
            FRONTEND v1.0 · REST API CONTRACT READY
          </p>
        </div>
      </div>
    </footer>
  );
}
