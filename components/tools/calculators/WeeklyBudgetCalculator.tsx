'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function WeeklyBudgetCalculator() {
  const [income, setIncome] = useState('');
  const [fixed, setFixed] = useState('');
  const [result, setResult] = useState<{ discretionary: number; weekly: number; daily: number } | null>(null);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    const fixedAmt = parseFloat(fixed) || 0;
    const discretionary = inc - fixedAmt;
    setResult({ discretionary, weekly: discretionary / 4.33, daily: discretionary / 4.33 / 7 });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Monthly Take-Home Income', value: income, setter: setIncome, placeholder: '4,000' },
        { label: 'Fixed Monthly Expenses (rent, car, etc.)', value: fixed, setter: setFixed, placeholder: '2,200' },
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

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Weekly Budget
      </button>

      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[
            { label: 'Monthly Discretionary', value: result.discretionary, color: 'gray' },
            { label: 'Weekly Budget', value: result.weekly, color: 'green' },
            { label: 'Daily Budget', value: result.daily, color: 'green' },
          ].map(({ label, value, color }) => (
            <div key={label} className={`bg-${color}-50 border border-${color}-100 rounded-xl p-4 text-center`}>
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className={`text-lg font-bold text-${color === 'green' ? 'green-700' : 'gray-900'}`}>${fmt(value)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
