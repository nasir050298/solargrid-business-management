import { useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { apiGet } from '../lib/api';
import { BadgeDollarSign, Boxes, CalendarClock, Handshake, Receipt, ShieldAlert, TicketCheck, Users } from 'lucide-react';

type DashboardData = {
  stats: Record<string, number>;
  revenue: { month: string; sales: number; service: number }[];
  orders: { id: string; customer: string; system: string; amount: number; stage: string; date: string }[];
  serviceTickets: { id: string; customer: string; issue: string; priority: string; assignedTo: string; status: string }[];
};

const icons = [BadgeDollarSign, Receipt, CalendarClock, TicketCheck, Boxes, Handshake, Users, ShieldAlert];

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  useEffect(() => { apiGet<DashboardData>('/dashboard').then(setData); }, []);
  if (!data) return <div className="p-8">Loading dashboard...</div>;

  const stats = [
    ['Monthly Revenue', `$${data.stats.monthlyRevenue.toLocaleString()}`],
    ['Active Orders', data.stats.activeOrders],
    ['Pending Installations', data.stats.pendingInstallations],
    ['Warranty Tickets', data.stats.warrantyTickets],
    ['Inventory Value', `$${data.stats.inventoryValue.toLocaleString()}`],
    ['Dealers', data.stats.dealers],
    ['Customers', data.stats.customers],
    ['Conversion Rate', `${data.stats.conversionRate}%`]
  ];

  return (
    <div className="space-y-8 p-4 lg:p-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value], index) => {
          const Icon = icons[index];
          return <div key={label} className="card p-5">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-3xl font-black text-slate-900">{value}</p></div>
              <div className="rounded-2xl bg-gradient-to-br from-amber-100 to-teal-100 p-3 text-teal-800"><Icon /></div>
            </div>
          </div>;
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="card p-6">
          <div className="mb-6"><h3 className="text-xl font-black text-slate-900">Revenue Trend</h3><p className="text-sm text-slate-500">Sales and service revenue performance</p></div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.revenue}>
                <defs><linearGradient id="sales" x1="0" x2="0" y1="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#fef3c7" />
                <XAxis dataKey="month" /><YAxis /><Tooltip />
                <Area type="monotone" dataKey="sales" stroke="#f59e0b" fill="url(#sales)" strokeWidth={3} />
                <Area type="monotone" dataKey="service" stroke="#0f766e" fill="#ccfbf1" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card p-6">
          <h3 className="mb-4 text-xl font-black text-slate-900">Service Tickets</h3>
          <div className="space-y-3">
            {data.serviceTickets.map(t => <div key={t.id} className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
              <div className="flex items-center justify-between"><p className="font-black text-slate-900">{t.id}</p><span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-teal-700">{t.priority}</span></div>
              <p className="mt-2 text-sm font-semibold text-slate-700">{t.customer}</p><p className="text-sm text-slate-500">{t.issue}</p>
            </div>)}
          </div>
        </section>
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-amber-100 p-6"><h3 className="text-xl font-black text-slate-900">Recent Solar Orders</h3></div>
        <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-amber-50 text-slate-600"><tr><th className="p-4">Order</th><th>Customer</th><th>System</th><th>Amount</th><th>Stage</th></tr></thead><tbody>{data.orders.map(o => <tr key={o.id} className="border-t border-amber-50"><td className="p-4 font-bold text-teal-800">{o.id}</td><td>{o.customer}</td><td>{o.system}</td><td>${o.amount.toLocaleString()}</td><td><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">{o.stage}</span></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
