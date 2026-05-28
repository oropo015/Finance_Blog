'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calcCompoundAnnual(pmt: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return pmt * 12 * years;
  return (pmt * 12 / 12) * ((Math.pow(1 + r, n) - 1) / r);
}

export default function DailySavingsCalculator() {
  const [daily, setDaily] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ annual: number; totalContrib: number; withInterest: number; interest: number } | null>(null);

  const calculate = () => {
    const d = parseFloat(daily) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseFloat(years) || 0;
    const annual = d * 365;
    const monthly = d * 365 / 12;
    const totalContrib = d * 365 * y;
    const withInterest = calcCompoundAnnual(monthly, r, y);
    setResult({ annual, totalContrib, withInterest, interest: withInterest - totalContrib });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Daily Savings Amount', value: daily, setter: setDaily, placeholder: '10', prefix: '$' },
        { label: 'Annual Interest Rate (%)', value: rate, setter: setRate, placeholder: '4.5', prefix: '%' },
        { label: 'Time Period (years)', value: years, setter: setYears, placeholder: '10', prefix: '' },
      ].map(({ label, value, setter, placeholder, prefix }) => (
        <div key={label}>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
          <div className="relative">
            {prefix && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">{prefix}</span>}
            <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className={`w-full ${prefix ? 'pl-8' : 'pl-4'} pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100`} />
          </div>
        </div>
      ))}

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Savings
      </button>

      {result && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Annual Savings</p>
            <p className="text-lg font-bold text-gray-900">${fmt(result.annual)}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Contributed</p>
            <p className="text-lg font-bold text-gray-900">${fmt(result.totalContrib)}</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Interest Earned</p>
            <p className="text-lg font-bold text-blue-700">${fmt(result.interest)}</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Final Balance</p>
            <p className="text-lg font-bold text-green-700">${fmt(result.withInterest)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
