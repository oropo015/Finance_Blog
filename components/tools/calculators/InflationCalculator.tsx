'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function InflationCalculator() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('3');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ futureValue: number; realValue: number; loss: number } | null>(null);

  const calculate = () => {
    const a = parseFloat(amount) || 0;
    const r = parseFloat(rate) / 100 || 0.03;
    const y = parseFloat(years) || 0;
    const futureValue = a * Math.pow(1 + r, y);
    const realValue = a / Math.pow(1 + r, y);
    setResult({ futureValue, realValue, loss: a - realValue });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Amount</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="10,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Inflation Rate</label>
        <div className="grid grid-cols-4 gap-2 mb-2">
          {['2', '3', '4', '7'].map((r) => (
            <button key={r} onClick={() => setRate(r)}
              className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${rate === r ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {r}%
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.1"
            className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Time Period (years)</label>
        <input type="number" value={years} onChange={(e) => setYears(e.target.value)} placeholder="10"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Impact
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
            <p className="text-sm text-amber-700 font-medium mb-1">Future Purchasing Power of Your Money</p>
            <p className="text-3xl font-bold text-amber-800">${fmt(result.realValue)}</p>
            <p className="text-sm text-amber-600 mt-1">You lose ${fmt(result.loss)} in purchasing power</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">What costs ${fmt(parseFloat(amount) || 0)} today will cost:</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.futureValue)}</p>
            <p className="text-xs text-gray-400">in {years} years at {rate}% inflation</p>
          </div>
        </div>
      )}
    </div>
  );
}
