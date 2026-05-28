'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ interest: number; total: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) / 100 || 0;
    const t = parseFloat(years) || 0;
    const interest = p * r * t;
    setResult({ interest, total: p + interest });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Principal Amount', value: principal, setter: setPrincipal, placeholder: '10,000', prefix: '$' },
        { label: 'Annual Interest Rate (%)', value: rate, setter: setRate, placeholder: '5', prefix: '%' },
        { label: 'Time Period (years)', value: years, setter: setYears, placeholder: '3', prefix: '' },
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
        Calculate
      </button>

      {result && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Interest Earned</p>
            <p className="text-xl font-bold text-blue-700">${fmt(result.interest)}</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Final Amount</p>
            <p className="text-xl font-bold text-green-700">${fmt(result.total)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
