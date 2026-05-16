import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

export default function TablePage({ title, subtitle, endpoint }: { title: string; subtitle: string; endpoint: string }) {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [error, setError] = useState('');
  useEffect(() => { apiGet<Record<string, unknown>[]>(endpoint).then(setRows).catch(e => setError(e.message)); }, [endpoint]);
  const keys = rows[0] ? Object.keys(rows[0]) : [];
  return <div className="space-y-6 p-4 lg:p-8">
    <div><h3 className="text-3xl font-black text-slate-900">{title}</h3><p className="mt-2 text-slate-500">{subtitle}</p></div>
    {error && <p className="rounded-xl bg-red-50 p-4 text-red-600">{error}</p>}
    <section className="card overflow-hidden">
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead className="bg-amber-50 text-slate-600"><tr>{keys.map(k => <th key={k} className="p-4 capitalize">{k.replace(/([A-Z])/g, ' $1')}</th>)}</tr></thead>
        <tbody>{rows.map((row, idx) => <tr key={idx} className="border-t border-amber-50 hover:bg-amber-50/40">{keys.map(k => <td key={k} className="p-4 font-medium text-slate-700">{String(row[k])}</td>)}</tr>)}</tbody>
      </table></div>
    </section>
  </div>;
}
