'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function PresentValueCalculator() {
  const [future, setFuture] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ pv: number; discount: number } | null>(null);

  const calculate = () => {
    const fv = parseFloat(future) || 0;
    const r = parseFloat(rate) / 100 || 0;
    const y = parseFloat(years) || 0;
    const pv = fv / Math.pow(1 + r, y);
    setResult({ pv, discount: fv - pv });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Future Value (amount to receive)', value: future, setter: setFuture, placeholder: '50,000', prefix: '$' },
        { label: 'Discount Rate / Expected Return (%)', value: rate, setter: setRate, placeholder: '6', prefix: '%' },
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
        Calculate Present Value
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Present Value Today</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.pv)}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Discount Amount</p>
            <p className="text-xl font-bold text-gray-700">${fmt(result.discount)}</p>
            <p className="text-xs text-gray-400 mt-1">This is the opportunity cost of waiting</p>
          </div>
        </div>
      )}
    </div>
  );
}
