'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function CreditLimitUsageCalculator() {
  const [limit, setLimit] = useState('');
  const [target, setTarget] = useState('30');
  const [current, setCurrent] = useState('');
  const [result, setResult] = useState<{ maxBalance: number; currentUtil: number | null } | null>(null);

  const calculate = () => {
    const l = parseFloat(limit) || 0;
    const t = parseFloat(target) || 30;
    const c = parseFloat(current) || 0;
    setResult({ maxBalance: l * (t / 100), currentUtil: c > 0 ? (c / l) * 100 : null });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Credit Card Limit</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={limit} onChange={(e) => setLimit(e.target.value)} placeholder="10,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Target Utilization</label>
        <div className="grid grid-cols-4 gap-2">
          {['10', '20', '30', 'custom'].map((t) => (
            <button key={t} onClick={() => t !== 'custom' && setTarget(t)}
              className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${target === t ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {t === 'custom' ? 'Custom' : `${t}%`}
            </button>
          ))}
        </div>
        <div className="relative mt-2">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
          <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} min="1" max="100"
            className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Balance (optional)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="0"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Max Balance
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Maximum Balance for {target}% Utilization</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.maxBalance)}</p>
          </div>
          {result.currentUtil !== null && (
            <div className={`border rounded-xl p-4 ${result.currentUtil <= parseFloat(target) ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
              <p className="text-xs text-gray-500 mb-1">Your Current Utilization</p>
              <p className={`text-xl font-bold ${result.currentUtil <= parseFloat(target) ? 'text-green-700' : 'text-red-600'}`}>{result.currentUtil.toFixed(1)}%</p>
              <p className="text-sm mt-1 text-gray-600">
                {result.currentUtil <= parseFloat(target) ? 'Within target' : `Pay down $${fmt((parseFloat(current) || 0) - result.maxBalance)} to reach target`}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
