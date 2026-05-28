'use client';

import { useState } from 'react';

function calcCompound(principal: number, annualRate: number, years: number, compoundsPerYear: number, monthlyContrib: number) {
  const r = annualRate / 100 / compoundsPerYear;
  const n = compoundsPerYear * years;
  const principalGrowth = principal * Math.pow(1 + r, n);
  const contribGrowth = monthlyContrib * 12 / compoundsPerYear * ((Math.pow(1 + r, n) - 1) / r);
  return principalGrowth + contribGrowth;
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [contrib, setContrib] = useState('');
  const [compound, setCompound] = useState('12');
  const [result, setResult] = useState<{ fv: number; totalContrib: number; interest: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseFloat(years) || 0;
    const c = parseFloat(contrib) || 0;
    const cp = parseInt(compound) || 12;
    const fv = calcCompound(p, r, y, cp, c);
    const totalContrib = p + c * 12 * y;
    setResult({ fv, totalContrib, interest: fv - totalContrib });
  };

  const compoundLabels: Record<string, string> = { '1': 'Annually', '4': 'Quarterly', '12': 'Monthly', '365': 'Daily' };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Initial Investment', value: principal, setter: setPrincipal, placeholder: '5,000', prefix: '$' },
          { label: 'Annual Interest Rate (%)', value: rate, setter: setRate, placeholder: '7', prefix: '%' },
          { label: 'Investment Period (years)', value: years, setter: setYears, placeholder: '20', prefix: '' },
          { label: 'Monthly Contribution', value: contrib, setter: setContrib, placeholder: '200', prefix: '$' },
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

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Compounding Frequency</label>
        <div className="grid grid-cols-4 gap-2">
          {['1', '4', '12', '365'].map((c) => (
            <button key={c} onClick={() => setCompound(c)}
              className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${compound === c ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {compoundLabels[c]}
            </button>
          ))}
        </div>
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
              <p className="text-lg font-bold text-gray-800">${fmt(result.totalContrib)}</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Interest Earned</p>
              <p className="text-lg font-bold text-blue-700">${fmt(result.interest)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
