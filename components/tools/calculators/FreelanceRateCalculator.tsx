'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function FreelanceRateCalculator() {
  const [target, setTarget] = useState('');
  const [bizExpenses, setBizExpenses] = useState('');
  const [billableHours, setBillableHours] = useState('25');
  const [result, setResult] = useState<{ minRate: number; recommendedRate: number; annualBillable: number } | null>(null);

  const calculate = () => {
    const t = parseFloat(target) || 0;
    const e = parseFloat(bizExpenses) || 0;
    const bh = parseFloat(billableHours) || 25;
    const annualBillable = bh * 50;
    const seTaxBuffer = 0.18;
    const grossNeeded = (t + e) / (1 - seTaxBuffer);
    const minRate = grossNeeded / annualBillable;
    setResult({ minRate, recommendedRate: minRate * 1.2, annualBillable });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Target Annual Take-Home Income', value: target, setter: setTarget, placeholder: '60,000', prefix: '$' },
        { label: 'Annual Business Expenses', value: bizExpenses, setter: setBizExpenses, placeholder: '8,000', prefix: '$' },
      ].map(({ label, value, setter, placeholder, prefix }) => (
        <div key={label}>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">{prefix}</span>
            <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
          </div>
        </div>
      ))}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Billable Hours/Week</label>
        <div className="grid grid-cols-4 gap-2">
          {['20', '25', '30', '35'].map((h) => (
            <button key={h} onClick={() => setBillableHours(h)}
              className={`py-2 rounded-xl text-sm font-semibold border transition-colors ${billableHours === h ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
              {h}h
            </button>
          ))}
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Rate
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Recommended Rate</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.recommendedRate)}/hr</p>
            <p className="text-sm text-green-600 mt-1">Minimum viable: ${fmt(result.minRate)}/hr</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs text-gray-500">Annual billable hours: <strong>{result.annualBillable}</strong> ({billableHours}hrs × 50 weeks)</p>
            <p className="text-xs text-gray-400 mt-1">Recommended rate includes a 20% buffer above minimum for business growth and slow periods.</p>
          </div>
        </div>
      )}
    </div>
  );
}
