'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function PayRaiseCalculator() {
  const [current, setCurrent] = useState('');
  const [newSalary, setNewSalary] = useState('');
  const [raisePct, setRaisePct] = useState('');
  const [mode, setMode] = useState<'amount' | 'percent'>('amount');
  const [result, setResult] = useState<{ increase: number; pct: number; monthly: number; biweekly: number; takeHome: number } | null>(null);

  const calculate = () => {
    const c = parseFloat(current) || 0;
    let newAmt = 0;
    if (mode === 'amount') {
      newAmt = parseFloat(newSalary) || 0;
    } else {
      newAmt = c * (1 + (parseFloat(raisePct) || 0) / 100);
    }
    const increase = newAmt - c;
    const pct = c > 0 ? (increase / c) * 100 : 0;
    setResult({ increase, pct, monthly: increase / 12, biweekly: increase / 26, takeHome: increase * 0.72 });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Annual Salary</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="60,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Enter By</label>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[['amount', 'New Salary'], ['percent', 'Raise %']].map(([val, label]) => (
            <button key={val} onClick={() => setMode(val as 'amount' | 'percent')}
              className={`py-2 rounded-xl text-sm font-semibold border transition-colors ${mode === val ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
              {label}
            </button>
          ))}
        </div>
        {mode === 'amount' ? (
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
            <input type="number" value={newSalary} onChange={(e) => setNewSalary(e.target.value)} placeholder="65,000"
              className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
          </div>
        ) : (
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
            <input type="number" value={raisePct} onChange={(e) => setRaisePct(e.target.value)} placeholder="8.3"
              className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
          </div>
        )}
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Raise Impact
      </button>
      {result && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Annual Increase</p>
            <p className="text-xl font-bold text-green-700">+${fmt(result.increase)}</p>
            <p className="text-xs text-green-600">({result.pct.toFixed(1)}% raise)</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Est. Take-Home/yr</p>
            <p className="text-xl font-bold text-green-700">+${fmt(result.takeHome)}</p>
            <p className="text-xs text-green-600">(~72% after tax)</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Monthly Increase</p>
            <p className="text-lg font-bold text-gray-900">+${fmt(result.monthly)}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Biweekly Increase</p>
            <p className="text-lg font-bold text-gray-900">+${fmt(result.biweekly)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
