export default function Placeholder({ title }: { title: string }) {
  return <div className="p-4 lg:p-8"><div className="card p-10"><h3 className="text-3xl font-black text-slate-900">{title}</h3><p className="mt-3 text-slate-500">This module is prepared for future expansion with CRUD operations, filters, reports, and export options.</p></div></div>;
}
