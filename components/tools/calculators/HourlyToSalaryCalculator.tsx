'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function HourlyToSalaryCalculator() {
  const [hourly, setHourly] = useState('');
  const [hours, setHours] = useState('40');
  const [weeks, setWeeks] = useState('52');
  const [result, setResult] = useState<{ annual: number; monthly: number; biweekly: number; weekly: number } | null>(null);

  const calculate = () => {
    const h = parseFloat(hourly) || 0;
    const hw = parseFloat(hours) || 40;
    const w = parseFloat(weeks) || 52;
    const annual = h * hw * w;
    setResult({ annual, monthly: annual / 12, biweekly: annual / 26, weekly: annual / w });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Hourly Wage</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={hourly} onChange={(e) => setHourly(e.target.value)} placeholder="22"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Hours/Week</label>
          <input type="number" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="40"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Weeks/Year</label>
          <input type="number" value={weeks} onChange={(e) => setWeeks(e.target.value)} placeholder="52"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Convert to Salary
      </button>
      {result && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center col-span-2">
            <p className="text-xs text-gray-500 mb-1">Annual Salary</p>
            <p className="text-3xl font-bold text-green-700">${fmt(result.annual)}</p>
          </div>
          {[{ label: 'Monthly', value: result.monthly }, { label: 'Biweekly', value: result.biweekly }, { label: 'Weekly', value: result.weekly }, { label: 'Daily (÷5)', value: result.weekly / 5 }].map(({ label, value }) => (
            <div key={label} className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className="text-lg font-bold text-gray-900">${fmt(value)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
