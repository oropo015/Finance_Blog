'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function RoiCalculator() {
  const [cost, setCost] = useState('');
  const [value, setValue] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ roi: number; annualized: number; netProfit: number } | null>(null);

  const calculate = () => {
    const c = parseFloat(cost) || 0;
    const v = parseFloat(value) || 0;
    const y = parseFloat(years) || 0;
    const roi = c > 0 ? ((v - c) / c) * 100 : 0;
    const annualized = y > 0 ? (Math.pow(1 + roi / 100, 1 / y) - 1) * 100 : roi;
    setResult({ roi, annualized, netProfit: v - c });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Initial Cost / Investment', value: cost, setter: setCost, placeholder: '5,000', prefix: '$' },
        { label: 'Current / Final Value', value, setter: setValue, placeholder: '8,500', prefix: '$' },
        { label: 'Time Period (years)', value: years, setter: setYears, placeholder: '4', prefix: '' },
      ].map(({ label, value: v, setter, placeholder, prefix }) => (
        <div key={label}>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
          <div className="relative">
            {prefix && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">{prefix}</span>}
            <input type="number" value={v} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className={`w-full ${prefix ? 'pl-8' : 'pl-4'} pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100`} />
          </div>
        </div>
      ))}
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate ROI
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className={`border rounded-xl p-4 text-center ${result.roi >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
            <p className="text-xs text-gray-500 mb-1">Total ROI</p>
            <p className={`text-xl font-bold ${result.roi >= 0 ? 'text-green-700' : 'text-red-600'}`}>{result.roi.toFixed(1)}%</p>
          </div>
          <div className={`border rounded-xl p-4 text-center ${result.annualized >= 0 ? 'bg-blue-50 border-blue-100' : 'bg-red-50 border-red-100'}`}>
            <p className="text-xs text-gray-500 mb-1">Annualized</p>
            <p className={`text-xl font-bold ${result.annualized >= 0 ? 'text-blue-700' : 'text-red-600'}`}>{result.annualized.toFixed(1)}%</p>
          </div>
          <div className={`border rounded-xl p-4 text-center ${result.netProfit >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
            <p className="text-xs text-gray-500 mb-1">Net Profit</p>
            <p className={`text-xl font-bold ${result.netProfit >= 0 ? 'text-green-700' : 'text-red-600'}`}>
              {result.netProfit < 0 ? '−' : '+'}${fmt(Math.abs(result.netProfit))}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
