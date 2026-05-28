'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function FutureValueCalculator() {
  const [present, setPresent] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ fv: number; growth: number; multiplier: number } | null>(null);

  const calculate = () => {
    const pv = parseFloat(present) || 0;
    const r = parseFloat(rate) / 100 || 0;
    const y = parseFloat(years) || 0;
    const fv = pv * Math.pow(1 + r, y);
    setResult({ fv, growth: fv - pv, multiplier: pv > 0 ? fv / pv : 0 });
  };

  const rule72 = rate ? (72 / parseFloat(rate)).toFixed(1) : null;

  return (
    <div className="space-y-5">
      {[
        { label: 'Present Value', value: present, setter: setPresent, placeholder: '10,000', prefix: '$' },
        { label: 'Annual Return Rate (%)', value: rate, setter: setRate, placeholder: '8', prefix: '%' },
        { label: 'Time Period (years)', value: years, setter: setYears, placeholder: '20', prefix: '' },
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
      {rule72 && <p className="text-xs text-gray-500 bg-green-50 border border-green-100 rounded-lg px-3 py-2">Rule of 72: At {rate}%, your money doubles in ~{rule72} years</p>}
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Future Value
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Future Value</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.fv)}</p>
            <p className="text-sm text-green-600 mt-1">{result.multiplier.toFixed(2)}× your money</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Growth</p>
            <p className="text-xl font-bold text-blue-700">+${fmt(result.growth)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
