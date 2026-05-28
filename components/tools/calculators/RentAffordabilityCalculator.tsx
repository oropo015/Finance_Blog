'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function RentAffordabilityCalculator() {
  const [income, setIncome] = useState('');
  const [rent, setRent] = useState('');
  const [result, setResult] = useState<{ maxRent: number; actualPct: number | null; isAffordable: boolean | null } | null>(null);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    const maxRent = inc * 0.3;
    const actualRent = parseFloat(rent) || 0;
    setResult({
      maxRent,
      actualPct: actualRent > 0 ? (actualRent / inc) * 100 : null,
      isAffordable: actualRent > 0 ? actualRent <= maxRent : null,
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gross Monthly Income (before tax)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="6,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Rent You're Considering (optional)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={rent} onChange={(e) => setRent(e.target.value)} placeholder="1,800"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Check Affordability
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Recommended Max Rent (30%)</p>
            <p className="text-2xl font-bold text-green-700">${fmt(result.maxRent)}/month</p>
          </div>
          {result.actualPct !== null && result.isAffordable !== null && (
            <div className={`border rounded-xl p-4 ${result.isAffordable ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
              <p className="text-xs text-gray-500 mb-1">Your Rent Percentage</p>
              <p className={`text-2xl font-bold ${result.isAffordable ? 'text-green-700' : 'text-red-600'}`}>{result.actualPct.toFixed(1)}% of income</p>
              <p className={`text-sm mt-1 ${result.isAffordable ? 'text-green-600' : 'text-red-600'}`}>
                {result.isAffordable ? 'Within the 30% guideline' : 'Above the 30% guideline — consider a lower-cost option'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
