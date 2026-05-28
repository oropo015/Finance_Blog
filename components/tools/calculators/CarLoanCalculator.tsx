'use client';

import { useState } from 'react';

function pmt(principal: number, annualRate: number, months: number) {
  const r = annualRate / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CarLoanCalculator() {
  const [price, setPrice] = useState('');
  const [down, setDown] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState('60');
  const [result, setResult] = useState<{ loan: number; monthly: number; total: number; interest: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(price) || 0;
    const d = parseFloat(down) || 0;
    const r = parseFloat(rate) || 0;
    const n = parseInt(term) || 60;
    const loan = p - d;
    const monthly = pmt(loan, r, n);
    const total = monthly * n;
    setResult({ loan, monthly, total, interest: total - loan });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Vehicle Price', value: price, setter: setPrice, placeholder: '30,000', prefix: '$' },
        { label: 'Down Payment', value: down, setter: setDown, placeholder: '3,000', prefix: '$' },
        { label: 'Annual Interest Rate', value: rate, setter: setRate, placeholder: '6.5', prefix: '%' },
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
        <label className="block text-sm font-semibold text-gray-700 mb-2">Loan Term</label>
        <div className="grid grid-cols-4 gap-2">
          {['24', '36', '48', '60', '72', '84'].map((t) => (
            <button key={t} onClick={() => setTerm(t)}
              className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${term === t ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {t}mo
            </button>
          ))}
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Payment
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Monthly Payment</p>
            <p className="text-xl font-bold text-green-700">${fmt(result.monthly)}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Cost</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.total)}</p>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Interest Paid</p>
            <p className="text-xl font-bold text-red-600">${fmt(result.interest)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
