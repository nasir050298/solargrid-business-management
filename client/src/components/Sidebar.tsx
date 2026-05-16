import { BarChart3, Boxes, CalendarDays, ClipboardList, Gauge, Handshake, LayoutDashboard, LogOut, Receipt, Settings, ShieldCheck, SunMedium, Users, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Boxes },
  { id: 'orders', label: 'Orders', icon: Receipt },
  { id: 'dealers', label: 'Dealers', icon: Handshake },
  { id: 'installations', label: 'Installations', icon: CalendarDays },
  { id: 'service', label: 'Warranty & Service', icon: Wrench },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'calculator', label: 'Solar Calculator', icon: Gauge },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings }
];

export default function Sidebar({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  const { user, logout } = useAuth();
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 flex-col bg-gradient-to-b from-teal-950 via-teal-900 to-amber-950 text-white lg:flex">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
        <div className="rounded-2xl bg-amber-400 p-3 text-teal-950 shadow-lg shadow-amber-500/30"><SunMedium /></div>
        <div>
          <h1 className="text-xl font-black tracking-tight">SolarGrid CRM</h1>
          <p className="text-xs text-amber-100">Energy Business Command Center</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
        {nav.map(item => {
          const Icon = item.icon;
          const selected = active === item.id;
          return (
            <button key={item.id} onClick={() => setActive(item.id)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${selected ? 'bg-white text-teal-950 shadow-lg' : 'text-teal-50 hover:bg-white/10'}`}>
              <Icon className={`h-5 w-5 ${selected ? 'text-amber-500' : 'text-amber-200'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="mb-4 rounded-2xl bg-white/10 p-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-amber-300" />
            <div>
              <p className="font-bold">{user?.name}</p>
              <p className="text-xs text-teal-100">{user?.role}</p>
            </div>
          </div>
        </div>
        <button onClick={logout} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-bold hover:bg-white/20">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  );
}
