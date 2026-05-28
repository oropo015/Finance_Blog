'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SavingsGoalCalculator() {
  const [goal, setGoal] = useState('');
  const [current, setCurrent] = useState('');
  const [months, setMonths] = useState('');
  const [result, setResult] = useState<{ monthly: number; total: number; gap: number } | null>(null);

  const calculate = () => {
    const g = parseFloat(goal) || 0;
    const c = parseFloat(current) || 0;
    const m = parseInt(months) || 1;
    const gap = Math.max(0, g - c);
    setResult({ monthly: gap / m, total: gap, gap });
  };

  const years = months ? (parseInt(months) / 12).toFixed(1) : null;

  return (
    <div className="space-y-5">
      {[
        { label: 'Savings Goal', value: goal, setter: setGoal, placeholder: '10,000' },
        { label: 'Current Savings', value: current, setter: setCurrent, placeholder: '0' },
      ].map(({ label, value, setter, placeholder }) => (
        <div key={label}>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
            <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
          </div>
        </div>
      ))}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Timeline (months){years && years !== '0.0' ? ` ≈ ${years} years` : ''}</label>
        <input type="number" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="18"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Monthly Savings
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Required Monthly Savings</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.monthly)}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total to Save</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.gap)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
