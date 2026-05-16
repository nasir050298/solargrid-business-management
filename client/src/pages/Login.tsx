import { BatteryCharging, Lock, Mail, PanelTop, SunMedium, Zap } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@solargrid.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try { await login(email, password); } catch (err) { setError(err instanceof Error ? err.message : 'Login failed'); } finally { setLoading(false); }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#fef3c7,transparent_35%),linear-gradient(135deg,#fffbeb,#ecfeff)] p-4 text-slate-900">
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-amber-200 bg-white/80 px-5 py-2 font-semibold text-teal-800 shadow-sm">
            <SunMedium className="h-5 w-5 text-amber-500" /> SolarGrid CRM Platform
          </div>
          <div>
            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Solar Energy Business Management System
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Manage solar products, customers, dealers, quotations, installations, warranty claims, technicians, and sales analytics from one professional command center.
            </p>
          </div>
          <div className="grid max-w-3xl gap-4 md:grid-cols-3">
            {[['430+', 'Customers'], ['28', 'Dealers'], ['$128K', 'Monthly Revenue']].map(([value, label]) => (
              <div key={label} className="card p-5 text-center">
                <p className="text-3xl font-black text-teal-800">{value}</p>
                <p className="text-sm font-semibold text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="card p-8 lg:p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-3xl bg-gradient-to-br from-amber-400 to-teal-600 p-4 text-white shadow-lg"><Zap /></div>
            <div>
              <h2 className="text-3xl font-black">Access Business Console</h2>
              <p className="text-slate-500">Use demo credentials to enter.</p>
            </div>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Email</span>
              <div className="input-group">
                <Mail className="h-5 w-5 shrink-0 text-amber-500" />
                <input
                  className="field-input"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Password</span>
              <div className="input-group">
                <Lock className="h-5 w-5 shrink-0 text-amber-500" />
                <input
                  className="field-input"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </label>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}
            <button className="btn-primary w-full py-4 text-lg" disabled={loading}>{loading ? 'Signing in...' : 'Enter Dashboard'}</button>
          </form>
          <div className="mt-8 grid gap-3 text-sm text-slate-600">
            <p><b>Admin:</b> admin@solargrid.ai / password123</p>
            <p><b>Sales:</b> sales@solargrid.ai / password123</p>
            <p><b>Technician:</b> tech@solargrid.ai / password123</p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs font-bold text-slate-500">
            <div className="rounded-2xl bg-amber-50 p-4"><PanelTop className="mx-auto mb-2 text-amber-500" /> Panels</div>
            <div className="rounded-2xl bg-teal-50 p-4"><BatteryCharging className="mx-auto mb-2 text-teal-600" /> Batteries</div>
            <div className="rounded-2xl bg-amber-50 p-4"><Zap className="mx-auto mb-2 text-amber-500" /> Inverters</div>
          </div>
        </section>
      </div>
    </main>
  );
}
