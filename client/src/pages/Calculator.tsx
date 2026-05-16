import { Calculator as Calc, Home, SunMedium, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function Calculator() {
  const [monthlyBill, setMonthlyBill] = useState(120);
  const [sunHours, setSunHours] = useState(4.5);
  const result = useMemo(() => {
    const monthlyKwh = monthlyBill / 0.16;
    const dailyKwh = monthlyKwh / 30;
    const systemKw = dailyKwh / sunHours;
    const panels = Math.ceil((systemKw * 1000) / 550);
    const cost = Math.round(systemKw * 1250);
    return { monthlyKwh, systemKw, panels, cost };
  }, [monthlyBill, sunHours]);
  return <div className="space-y-8 p-4 lg:p-8">
    <div><h3 className="text-3xl font-black text-slate-900">Solar Quotation Calculator</h3><p className="mt-2 text-slate-500">Estimate system size, panel quantity, and project budget.</p></div>
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <section className="card p-6 space-y-5">
        <div className="rounded-3xl bg-gradient-to-br from-amber-400 to-teal-600 p-5 text-white"><Calc className="mb-3" /><h4 className="text-2xl font-black">Input Energy Data</h4></div>
        <label className="block"><span className="mb-2 block font-bold text-slate-700">Monthly Electricity Bill ($)</span><input className="input" type="number" value={monthlyBill} onChange={e => setMonthlyBill(Number(e.target.value))}/></label>
        <label className="block"><span className="mb-2 block font-bold text-slate-700">Average Sun Hours / Day</span><input className="input" type="number" step="0.1" value={sunHours} onChange={e => setSunHours(Number(e.target.value))}/></label>
      </section>
      <section className="grid gap-4 sm:grid-cols-2">
        {[['Estimated Monthly Usage', `${result.monthlyKwh.toFixed(0)} kWh`, Home], ['Recommended System', `${result.systemKw.toFixed(1)} kW`, Zap], ['550W Solar Panels', `${result.panels} panels`, SunMedium], ['Estimated Project Cost', `$${result.cost.toLocaleString()}`, Calc]].map(([label, value, Icon]) => {
          const I = Icon as typeof Calc;
          return <div key={String(label)} className="card p-6"><div className="mb-5 inline-flex rounded-2xl bg-amber-100 p-3 text-amber-600"><I /></div><p className="text-sm font-semibold text-slate-500">{label as string}</p><p className="mt-2 text-3xl font-black text-slate-900">{value as string}</p></div>;
        })}
      </section>
    </div>
  </div>;
}
