'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function EmergencyFundCalculator() {
  const [expenses, setExpenses] = useState('');
  const [months, setMonths] = useState('6');
  const [current, setCurrent] = useState('');
  const [monthly, setMonthly] = useState('');
  const [result, setResult] = useState<{ target: number; gap: number; monthsToGoal: number } | null>(null);

  const calculate = () => {
    const exp = parseFloat(expenses) || 0;
    const m = parseInt(months) || 6;
    const cur = parseFloat(current) || 0;
    const mon = parseFloat(monthly) || 0;
    const target = exp * m;
    const gap = Math.max(0, target - cur);
    const monthsToGoal = mon > 0 ? Math.ceil(gap / mon) : 0;
    setResult({ target, gap, monthsToGoal });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Monthly Essential Expenses</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="2,500"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Months of Coverage</label>
        <div className="grid grid-cols-3 gap-2">
          {['3', '6', '9'].map((m) => (
            <button key={m} onClick={() => setMonths(m)}
              className={`py-2 rounded-xl text-sm font-semibold border transition-colors ${months === m ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
              {m} months
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Savings</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
            <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="0"
              className="w-full pl-6 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Monthly Contribution</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
            <input type="number" value={monthly} onChange={(e) => setMonthly(e.target.value)} placeholder="500"
              className="w-full pl-6 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400" />
          </div>
        </div>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Goal
      </button>

      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Target</p>
            <p className="text-lg font-bold text-green-700">${fmt(result.target)}</p>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Still Need</p>
            <p className="text-lg font-bold text-amber-700">${fmt(result.gap)}</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Time to Goal</p>
            <p className="text-lg font-bold text-blue-700">{result.monthsToGoal > 0 ? `${result.monthsToGoal} mo` : result.gap === 0 ? 'Done!' : '—'}</p>
          </div>
        </div>
      )}
    </div>
  );
}
