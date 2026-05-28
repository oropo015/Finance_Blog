'use client';

import { useState } from 'react';

type Debt = { name: string; balance: string; apr: string; minimum: string };

function snowball(debts: { name: string; balance: number; apr: number; minimum: number }[], extra: number) {
  const sorted = [...debts].sort((a, b) => a.balance - b.balance);
  let months = 0;
  let totalInterest = 0;
  const remaining = sorted.map((d) => ({ ...d, remaining: d.balance }));
  const order: string[] = [];
  let extraPool = extra;

  while (remaining.some((d) => d.remaining > 0.01) && months < 600) {
    months++;
    const target = remaining.find((d) => d.remaining > 0.01);
    for (let i = 0; i < remaining.length; i++) {
      const d = remaining[i];
      if (d.remaining <= 0) continue;
      const interest = d.remaining * (d.apr / 100 / 12);
      totalInterest += interest;
      const payment = d.minimum + (d === target ? extraPool : 0);
      d.remaining = Math.max(0, d.remaining - (payment - interest));
      if (d.remaining <= 0) {
        order.push(d.name);
        extraPool += d.minimum;
      }
    }
  }
  return { months, totalInterest, order };
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function DebtSnowballCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    { name: 'Credit Card 1', balance: '', apr: '', minimum: '' },
    { name: 'Credit Card 2', balance: '', apr: '', minimum: '' },
  ]);
  const [extra, setExtra] = useState('');
  const [result, setResult] = useState<{ months: number; totalInterest: number; order: string[] } | null>(null);

  const addDebt = () => setDebts((p) => [...p, { name: `Debt ${p.length + 1}`, balance: '', apr: '', minimum: '' }]);
  const updateDebt = (i: number, field: keyof Debt, val: string) =>
    setDebts((p) => p.map((d, idx) => idx === i ? { ...d, [field]: val } : d));
  const removeDebt = (i: number) => setDebts((p) => p.filter((_, idx) => idx !== i));

  const calculate = () => {
    const parsed = debts.map((d) => ({ name: d.name, balance: parseFloat(d.balance) || 0, apr: parseFloat(d.apr) || 0, minimum: parseFloat(d.minimum) || 0 })).filter((d) => d.balance > 0);
    if (!parsed.length) return;
    setResult(snowball(parsed, parseFloat(extra) || 0));
  };

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {debts.map((debt, i) => (
          <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <input type="text" value={debt.name} onChange={(e) => updateDebt(i, 'name', e.target.value)}
                className="flex-1 text-sm font-semibold bg-transparent focus:outline-none text-gray-700" />
              {debts.length > 1 && <button onClick={() => removeDebt(i)} className="text-xs text-gray-400 hover:text-red-500">✕</button>}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[{ label: 'Balance $', field: 'balance' as keyof Debt }, { label: 'APR %', field: 'apr' as keyof Debt }, { label: 'Min $', field: 'minimum' as keyof Debt }].map(({ label, field }) => (
                <div key={field}>
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <input type="number" value={debt[field]} onChange={(e) => updateDebt(i, field, e.target.value)} placeholder="0"
                    className="w-full px-2 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 bg-white" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button onClick={addDebt} className="text-sm text-green-700 font-semibold hover:text-green-800 transition-colors">+ Add Another Debt</button>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Extra Monthly Payment</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="100"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Snowball
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Months to Freedom</p>
              <p className="text-2xl font-bold text-green-700">{result.months}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Interest</p>
              <p className="text-2xl font-bold text-red-600">${fmt(result.totalInterest)}</p>
            </div>
          </div>
          {result.order.length > 0 && (
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 mb-2">Payoff Order (Snowball)</p>
              <div className="flex flex-wrap gap-2">
                {result.order.map((name, i) => (
                  <span key={i} className="bg-white border border-gray-200 text-xs text-gray-700 font-semibold px-3 py-1 rounded-full">{i + 1}. {name}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
