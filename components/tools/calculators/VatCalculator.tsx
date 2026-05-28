'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function VatCalculator() {
  const [price, setPrice] = useState('');
  const [rate, setRate] = useState('20');
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [result, setResult] = useState<{ net: number; vat: number; gross: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(price) || 0;
    const r = parseFloat(rate) / 100 || 0;
    if (mode === 'add') {
      const vat = p * r;
      setResult({ net: p, vat, gross: p + vat });
    } else {
      const net = p / (1 + r);
      const vat = p - net;
      setResult({ net, vat, gross: p });
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Mode</label>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setMode('add')} className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${mode === 'add' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
            Add VAT (Net → Gross)
          </button>
          <button onClick={() => setMode('remove')} className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${mode === 'remove' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
            Remove VAT (Gross → Net)
          </button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{mode === 'add' ? 'Net Price (excl. VAT)' : 'Gross Price (incl. VAT)'}</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="100"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">VAT Rate</label>
        <div className="grid grid-cols-4 gap-2 mb-2">
          {['5', '10', '20', '25'].map((r) => (
            <button key={r} onClick={() => setRate(r)} className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${rate === r ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {r}%
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)}
            className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate VAT
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[{ label: 'Net Price', value: result.net, color: 'gray' }, { label: 'VAT Amount', value: result.vat, color: 'amber' }, { label: 'Gross Price', value: result.gross, color: 'green' }].map(({ label, value, color }) => (
            <div key={label} className={`bg-${color}-50 border border-${color}-100 rounded-xl p-4 text-center`}>
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className={`text-xl font-bold text-${color === 'green' ? 'green' : color === 'amber' ? 'amber' : 'gray'}-700`}>${fmt(value)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
