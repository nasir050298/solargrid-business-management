import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TablePage from './pages/TablePage';
import Calculator from './pages/Calculator';
import Placeholder from './pages/Placeholder';
import { useAuth } from './context/AuthContext';

const titles: Record<string, string> = {
  dashboard: 'Executive Dashboard',
  products: 'Products & Inventory',
  orders: 'Solar Orders',
  dealers: 'Dealer Network',
  installations: 'Installation Schedule',
  service: 'Warranty & Service Tickets',
  customers: 'Customer Management',
  calculator: 'Solar Calculator',
  analytics: 'Sales Analytics',
  settings: 'System Settings'
};

function Content({ active }: { active: string }) {
  if (active === 'dashboard') return <Dashboard />;
  if (active === 'products') return <TablePage title="Products & Inventory" subtitle="Track solar panels, inverters, batteries, structures, and protection devices." endpoint="/products" />;
  if (active === 'orders') return <TablePage title="Solar Orders" subtitle="Manage customer orders, quotation approvals, payments, and delivery stages." endpoint="/orders" />;
  if (active === 'dealers') return <TablePage title="Dealer Network" subtitle="Monitor regional distributors, sales partners, and dealer performance." endpoint="/dealers" />;
  if (active === 'installations') return <TablePage title="Installation Schedule" subtitle="Track field teams, site survey status, installation dates, and project handover." endpoint="/installations" />;
  if (active === 'service') return <TablePage title="Warranty & Service Tickets" subtitle="Manage warranty claims, after-sales support, technician assignments, and priorities." endpoint="/service-tickets" />;
  if (active === 'calculator') return <Calculator />;
  return <Placeholder title={titles[active] || 'Module'} />;
}

export default function App() {
  const { user } = useAuth();
  const [active, setActive] = useState('dashboard');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!user) return;
    const socket = io('http://localhost:5000');
    socket.on('notification', (data: { title: string; message: string }) => setNotice(`${data.title}: ${data.message}`));
    return () => { socket.disconnect(); };
  }, [user]);

  const title = useMemo(() => titles[active] || 'Dashboard', [active]);
  if (!user) return <Login />;

  return (
    <div className="min-h-screen bg-amber-50/60">
      <Sidebar active={active} setActive={setActive} />
      <main className="lg:pl-72">
        <Header title={title} />
        {notice && <div className="mx-4 mt-4 rounded-2xl border border-teal-100 bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-800 lg:mx-8">{notice}</div>}
        <Content active={active} />
      </main>
    </div>
  );
}
