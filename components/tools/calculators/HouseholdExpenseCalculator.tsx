'use client';

import { useState } from 'react';

const CATEGORIES = [
  { label: 'Housing (rent/mortgage)', key: 'housing' },
  { label: 'Utilities (electric, gas, water)', key: 'utilities' },
  { label: 'Internet & Phone', key: 'internet' },
  { label: 'Groceries & Household', key: 'groceries' },
  { label: 'Transportation', key: 'transport' },
  { label: 'Health Insurance', key: 'health' },
  { label: 'Car Insurance', key: 'car_ins' },
  { label: 'Subscriptions & Streaming', key: 'subs' },
  { label: 'Childcare / Education', key: 'childcare' },
  { label: 'Personal Care', key: 'personal' },
  { label: 'Clothing', key: 'clothing' },
  { label: 'Dining & Entertainment', key: 'dining' },
  { label: 'Miscellaneous', key: 'misc' },
];

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function HouseholdExpenseCalculator() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [income, setIncome] = useState('');
  const [result, setResult] = useState<{ total: number; remaining: number } | null>(null);

  const total = CATEGORIES.reduce((s, c) => s + (parseFloat(values[c.key] || '0') || 0), 0);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    setResult({ total, remaining: inc - total });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Monthly Income (optional)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="5,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">Monthly Household Expenses</p>
        <div className="space-y-2.5">
          {CATEGORIES.map((cat) => (
            <div key={cat.key} className="flex items-center gap-3">
              <label className="text-sm text-gray-600 flex-1">{cat.label}</label>
              <div className="relative w-32 flex-shrink-0">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input type="number" value={values[cat.key] || ''} onChange={(e) => setValues((p) => ({ ...p, [cat.key]: e.target.value }))}
                  placeholder="0" className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-700">Running Total</span>
        <span className="font-bold text-gray-900">${fmt(total)}</span>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Total
      </button>

      {result && income && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Expenses</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.total)}</p>
          </div>
          <div className={`border rounded-xl p-4 text-center ${result.remaining >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
            <p className="text-xs text-gray-500 mb-1">Remaining</p>
            <p className={`text-xl font-bold ${result.remaining >= 0 ? 'text-green-700' : 'text-red-600'}`}>{result.remaining < 0 ? '-' : ''}${fmt(Math.abs(result.remaining))}</p>
          </div>
        </div>
      )}
    </div>
  );
}
