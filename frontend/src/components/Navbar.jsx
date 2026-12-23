import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Leaf,
  Menu,
  X,
  PlusCircle,
  Truck,
  LayoutDashboard,
  ShoppingBasket,
  LogIn,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';

const ROLES = ['Donor', 'NGO', 'Volunteer', 'Admin'];

export default function Navbar() {
  const { currentUser, switchRole, logout, stats } = useFoodRescue();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Overview', icon: null },
    {
      to: '/rescues',
      label: 'Live Rescues',
      badge: stats.availableCount,
      icon: ShoppingBasket,
    },
    { to: '/donate', label: 'Donate Surplus', icon: PlusCircle },
    { to: '/logistics', label: 'Fleet Logistics', icon: Truck },
    { to: '/dashboard', label: 'Operations', icon: LayoutDashboard },
  ];

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-900 text-white shadow-sm'
        : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-emerald-100 shadow-sm transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-base font-bold tracking-tight text-slate-900 leading-none">
              Food Rescue
            </div>
            <div className="mt-0.5 text-[11px] font-medium tracking-wide text-emerald-800 uppercase">
              Management System
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {Icon && <Icon className="h-4 w-4" />}
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="ml-1 rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Quick Role Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setRoleMenuOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs hover:border-emerald-600 hover:text-emerald-900 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>
                Role: <strong className="text-slate-900">{currentUser?.role || 'Guest'}</strong>
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {roleMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg"
                onMouseLeave={() => setRoleMenuOpen(false)}
              >
                <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Preview Role View
                </div>
                {ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      switchRole(role);
                      setRoleMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                      currentUser?.role === role
                        ? 'bg-emerald-50 font-semibold text-emerald-900'
                        : 'text-slate-700 hover:bg-stone-100'
                    }`}
                  >
                    <span>{role}</span>
                    {currentUser?.role === role && (
                      <span className="text-[11px] font-mono text-emerald-700">ACTIVE</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {currentUser ? (
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100 transition-colors"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-slate-700 lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden space-y-2">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-emerald-900 text-white' : 'text-slate-700 hover:bg-stone-100'
                  }`
                }
              >
                <span className="flex items-center gap-2">
                  {Icon && <Icon className="h-4 w-4" />}
                  {item.label}
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-xs font-semibold text-amber-900">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}

          <div className="pt-3 border-t border-stone-200">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Switch Role Preview
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    switchRole(role);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    currentUser?.role === role
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                      : 'border-stone-200 text-slate-700'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-900 px-3 py-2 text-sm font-semibold text-white"
              >
                <LogIn className="h-4 w-4" />
                Account Sign In
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
