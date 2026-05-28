'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function TipCalculator() {
  const [bill, setBill] = useState('');
  const [tipPct, setTipPct] = useState('20');
  const [people, setPeople] = useState('1');
  const [result, setResult] = useState<{ tip: number; total: number; perPerson: number; tipPerPerson: number } | null>(null);

  const calculate = () => {
    const b = parseFloat(bill) || 0;
    const t = parseFloat(tipPct) / 100 || 0;
    const p = parseInt(people) || 1;
    const tip = b * t;
    const total = b + tip;
    setResult({ tip, total, perPerson: total / p, tipPerPerson: tip / p });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bill Total</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={bill} onChange={(e) => setBill(e.target.value)} placeholder="120"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Tip Percentage</label>
        <div className="grid grid-cols-5 gap-2 mb-2">
          {['10', '15', '18', '20', '25'].map((t) => (
            <button key={t} onClick={() => setTipPct(t)} className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${tipPct === t ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {t}%
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
          <input type="number" value={tipPct} onChange={(e) => setTipPct(e.target.value)}
            className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Split Between (people)</label>
        <div className="grid grid-cols-5 gap-2 mb-2">
          {['1', '2', '3', '4', '5'].map((p) => (
            <button key={p} onClick={() => setPeople(p)} className={`py-2 rounded-lg text-sm font-semibold border transition-colors ${people === p ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {p}
            </button>
          ))}
        </div>
        <input type="number" value={people} onChange={(e) => setPeople(e.target.value)} min="1"
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Tip
      </button>
      {result && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Tip Amount</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.tip)}</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Bill</p>
            <p className="text-xl font-bold text-green-700">${fmt(result.total)}</p>
          </div>
          {parseInt(people) > 1 && (
            <>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500 mb-1">Per Person (total)</p>
                <p className="text-xl font-bold text-blue-700">${fmt(result.perPerson)}</p>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500 mb-1">Per Person (tip)</p>
                <p className="text-xl font-bold text-blue-700">${fmt(result.tipPerPerson)}</p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
