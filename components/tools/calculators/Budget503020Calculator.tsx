'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function Budget503020Calculator() {
  const [income, setIncome] = useState('');
  const [result, setResult] = useState<{ needs: number; wants: number; savings: number } | null>(null);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    setResult({ needs: inc * 0.5, wants: inc * 0.3, savings: inc * 0.2 });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Monthly After-Tax Income</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="5,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Splits
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-blue-800 text-sm">Needs (50%)</span>
              <span className="font-bold text-blue-900 text-lg">${fmt(result.needs)}</span>
            </div>
            <p className="text-xs text-blue-600">Rent, utilities, groceries, insurance, minimum debt payments</p>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-amber-800 text-sm">Wants (30%)</span>
              <span className="font-bold text-amber-900 text-lg">${fmt(result.wants)}</span>
            </div>
            <p className="text-xs text-amber-600">Dining, entertainment, hobbies, streaming, gym</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-green-800 text-sm">Savings (20%)</span>
              <span className="font-bold text-green-900 text-lg">${fmt(result.savings)}</span>
            </div>
            <p className="text-xs text-green-600">Emergency fund, retirement, investments, extra debt payoff</p>
          </div>
        </div>
      )}
    </div>
  );
}
