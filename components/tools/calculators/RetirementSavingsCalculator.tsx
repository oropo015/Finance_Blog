'use client';

import { useState } from 'react';

function calcFV(principal: number, monthlyContrib: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal + monthlyContrib * n;
  return principal * Math.pow(1 + r, n) + monthlyContrib * ((Math.pow(1 + r, n) - 1) / r);
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function RetirementSavingsCalculator() {
  const [age, setAge] = useState('');
  const [retireAge, setRetireAge] = useState('65');
  const [current, setCurrent] = useState('');
  const [contrib, setContrib] = useState('');
  const [rate, setRate] = useState('7');
  const [result, setResult] = useState<{ fv: number; monthlyIncome: number; years: number } | null>(null);

  const calculate = () => {
    const a = parseInt(age) || 0;
    const ra = parseInt(retireAge) || 65;
    const years = Math.max(0, ra - a);
    const p = parseFloat(current) || 0;
    const c = parseFloat(contrib) || 0;
    const r = parseFloat(rate) || 7;
    const fv = calcFV(p, c, r, years);
    setResult({ fv, monthlyIncome: (fv * 0.04) / 12, years });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Current Age', value: age, setter: setAge, placeholder: '35' },
          { label: 'Retirement Age', value: retireAge, setter: setRetireAge, placeholder: '65' },
        ].map(({ label, value, setter, placeholder }) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
            <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
          </div>
        ))}
        {[
          { label: 'Current Savings', value: current, setter: setCurrent, placeholder: '50,000', prefix: '$' },
          { label: 'Monthly Contribution', value: contrib, setter: setContrib, placeholder: '800', prefix: '$' },
          { label: 'Annual Return Rate', value: rate, setter: setRate, placeholder: '7', prefix: '%' },
        ].map(({ label, value, setter, placeholder, prefix }) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>
              <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
                className="w-full pl-6 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
            </div>
          </div>
        ))}
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Project Retirement
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Projected Nest Egg at Retirement</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.fv)}</p>
            <p className="text-sm text-green-600 mt-1">In {result.years} years</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Estimated Monthly Income (4% Rule)</p>
            <p className="text-2xl font-bold text-blue-700">${fmt(result.monthlyIncome)}/mo</p>
            <p className="text-xs text-blue-600 mt-1">${fmt(result.monthlyIncome * 12)}/year</p>
          </div>
          <p className="text-xs text-gray-400 text-center">Does not account for inflation. Consider reducing projected return by ~3% for real purchasing power.</p>
        </div>
      )}
    </div>
  );
}
