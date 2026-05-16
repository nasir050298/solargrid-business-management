import { Bell, Search, SunMedium } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header({ title }: { title: string }) {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-10 border-b border-amber-100 bg-amber-50/80 px-4 py-4 backdrop-blur lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-amber-600">Solar Energy Business Management System</p>
          <h2 className="text-2xl font-black text-slate-900">{title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-amber-100 bg-white px-4 py-2 md:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <span className="text-sm text-slate-500">Search orders, dealers, products...</span>
          </div>
          <button className="rounded-2xl border border-amber-100 bg-white p-3 text-slate-700 shadow-sm"><Bell className="h-5 w-5" /></button>
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-2 shadow-sm">
            <div className="rounded-xl bg-amber-100 p-2 text-amber-600"><SunMedium className="h-5 w-5" /></div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
