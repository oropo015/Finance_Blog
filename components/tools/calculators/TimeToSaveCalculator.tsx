'use client';

import { useState } from 'react';

function monthsToReach(goal: number, current: number, monthly: number, annualRate: number): number {
  if (monthly <= 0) return Infinity;
  const r = annualRate / 100 / 12;
  if (r === 0) return Math.ceil((goal - current) / monthly);
  let balance = current;
  let months = 0;
  while (balance < goal && months < 1200) {
    balance = balance * (1 + r) + monthly;
    months++;
  }
  return months;
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function TimeToSaveCalculator() {
  const [goal, setGoal] = useState('');
  const [current, setCurrent] = useState('');
  const [monthly, setMonthly] = useState('');
  const [rate, setRate] = useState('');
  const [result, setResult] = useState<{ months: number; years: number; rem: number } | null>(null);

  const calculate = () => {
    const m = monthsToReach(parseFloat(goal) || 0, parseFloat(current) || 0, parseFloat(monthly) || 0, parseFloat(rate) || 0);
    if (!isFinite(m)) { setResult({ months: 0, years: 0, rem: 0 }); return; }
    setResult({ months: m, years: Math.floor(m / 12), rem: m % 12 });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Savings Goal', value: goal, setter: setGoal, placeholder: '20,000', prefix: '$' },
          { label: 'Current Balance', value: current, setter: setCurrent, placeholder: '3,000', prefix: '$' },
          { label: 'Monthly Contribution', value: monthly, setter: setMonthly, placeholder: '400', prefix: '$' },
          { label: 'Annual Interest Rate', value: rate, setter: setRate, placeholder: '4', prefix: '%' },
        ].map(({ label, value, setter, placeholder, prefix }) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
            <div className="relative">
              {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>}
              <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
                className={`w-full ${prefix ? 'pl-6' : 'pl-4'} pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100`} />
            </div>
          </div>
        ))}
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Timeline
      </button>

      {result && (
        <div className="bg-green-50 border border-green-100 rounded-xl p-5 text-center">
          {result.months === 0 ? (
            <p className="text-red-600 font-semibold">Please enter a monthly contribution greater than 0.</p>
          ) : (
            <>
              <p className="text-sm text-green-700 font-medium mb-2">Time to Reach Your Goal</p>
              <p className="text-3xl font-bold text-green-800 mb-1">
                {result.years > 0 ? `${result.years}y ` : ''}{result.rem > 0 ? `${result.rem}m` : ''}
              </p>
              <p className="text-sm text-green-600">{fmt(result.months)} months total</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
