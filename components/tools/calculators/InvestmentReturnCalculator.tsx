'use client';

import { useState } from 'react';

function calcFV(principal: number, monthlyContrib: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal + monthlyContrib * n;
  const pGrowth = principal * Math.pow(1 + r, n);
  const cGrowth = monthlyContrib * ((Math.pow(1 + r, n) - 1) / r);
  return pGrowth + cGrowth;
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function InvestmentReturnCalculator() {
  const [principal, setPrincipal] = useState('');
  const [contrib, setContrib] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ fv: number; totalContrib: number; gains: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(principal) || 0;
    const c = parseFloat(contrib) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseFloat(years) || 0;
    const fv = calcFV(p, c, r, y);
    const totalContrib = p + c * 12 * y;
    setResult({ fv, totalContrib, gains: fv - totalContrib });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Initial Investment', value: principal, setter: setPrincipal, placeholder: '10,000', prefix: '$' },
          { label: 'Monthly Contributions', value: contrib, setter: setContrib, placeholder: '300', prefix: '$' },
          { label: 'Annual Return Rate', value: rate, setter: setRate, placeholder: '8', prefix: '%' },
          { label: 'Investment Period (years)', value: years, setter: setYears, placeholder: '25', prefix: '' },
        ].map(({ label, value, setter, placeholder, prefix }) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
            <div className="relative">
              {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>}
              <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
                className={`w-full ${prefix ? 'pl-6' : 'pl-3'} pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100`} />
            </div>
          </div>
        ))}
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Growth
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Future Value</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.fv)}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Contributed</p>
              <p className="text-lg font-bold text-gray-900">${fmt(result.totalContrib)}</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Gains</p>
              <p className="text-lg font-bold text-blue-700">${fmt(result.gains)}</p>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs text-gray-500">Growth multiplier: <strong className="text-gray-700">{result.totalContrib > 0 ? (result.fv / result.totalContrib).toFixed(1) : '0'}×</strong> your contributions</p>
          </div>
        </div>
      )}
    </div>
  );
}
