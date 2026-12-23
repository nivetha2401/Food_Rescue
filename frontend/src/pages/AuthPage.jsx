import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, LogIn, UserPlus, Sparkles } from 'lucide-react';
import { useFoodRescue } from '../context/FoodRescueContext';
import { DEMO_USERS } from '../data/mockData';

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const { loginUser, registerUser } = useFoodRescue();

  const [role, setRole] = useState('NGO');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [area, setArea] = useState('Chennai Central');
  const [email, setEmail] = useState('ngo@foodrescue.org');
  const [password, setPassword] = useState('demo1234');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isRegister) {
        await registerUser({ name, email, password, role, organization, area });
      } else {
        await loginUser({ email, password, role });
      }
      navigate('/dashboard');
    } catch {
      // toast shows error
    } finally {
      setSubmitting(false);
    }
  };

  const quickLogin = async (demoUser) => {
    setSubmitting(true);
    try {
      await loginUser({ email: demoUser.email, role: demoUser.role, quickDemo: true });
      navigate('/dashboard');
    } catch {
      // toast shows error
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl lg:grid-cols-12">
        <div className="bg-emerald-950 p-8 text-emerald-50 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-800 text-emerald-100">
              <Leaf className="h-5 w-5" />
            </div>
            <h1 className="mt-6 font-display text-2xl font-extrabold text-white">
              Food Rescue Management System
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-emerald-200/90">
              Coordinate verified food donors, community shelters, and volunteer fleets backed by
              Oracle Database 21c XE.
            </p>
          </div>

          <div className="mt-10 space-y-3 border-t border-emerald-800/80 pt-6">
            <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Oracle Seeded Demo Accounts
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_USERS.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  disabled={submitting}
                  onClick={() => quickLogin(u)}
                  className="rounded-xl border border-emerald-800 bg-emerald-900/60 px-3 py-2 text-left text-xs hover:bg-emerald-800 transition-colors disabled:opacity-60"
                >
                  <div className="font-semibold text-white">{u.role}</div>
                  <div className="truncate text-[11px] text-emerald-200">{u.organization}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-8 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {isRegister ? 'Register Organization' : 'Sign In to Workspace'}
            </h2>
            <Link
              to={isRegister ? '/login' : '/register'}
              className="text-xs font-semibold text-emerald-800 hover:underline"
            >
              {isRegister ? 'Already registered? Sign In' : 'New partner? Register'}
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Account Role
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {['Donor', 'NGO', 'Volunteer', 'Admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${
                      role === r
                        ? 'border-emerald-800 bg-emerald-50 text-emerald-900'
                        : 'border-stone-200 text-slate-600 hover:bg-stone-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {isRegister && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Karthik Subramanian"
                      className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Locality / City *
                    </label>
                    <input
                      type="text"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Organization / Shelter Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Annai Community Kitchen"
                    className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Password *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors disabled:opacity-60"
            >
              {isRegister ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              <span>{submitting ? 'Authenticating...' : isRegister ? 'Create Partner Account' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
