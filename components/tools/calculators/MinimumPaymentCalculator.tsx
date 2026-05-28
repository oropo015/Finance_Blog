'use client';

import { useState } from 'react';

function calcMinPayoff(balance: number, apr: number, minPct: number, minFixed: number) {
  const r = apr / 100 / 12;
  let bal = balance;
  let months = 0;
  let totalInterest = 0;
  while (bal > 0.01 && months < 1200) {
    const interest = bal * r;
    totalInterest += interest;
    const payment = Math.max(bal * minPct / 100, minFixed);
    if (payment <= interest) break;
    bal = bal - (payment - interest);
    months++;
  }
  return { months, totalInterest, totalPaid: balance + totalInterest };
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function MinimumPaymentCalculator() {
  const [balance, setBalance] = useState('');
  const [apr, setApr] = useState('');
  const [minPct, setMinPct] = useState('2');
  const [minFixed, setMinFixed] = useState('25');
  const [result, setResult] = useState<ReturnType<typeof calcMinPayoff> | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const a = parseFloat(apr) || 0;
    const p = parseFloat(minPct) || 2;
    const f = parseFloat(minFixed) || 25;
    setResult(calcMinPayoff(b, a, p, f));
  };

  const years = result ? (result.months / 12).toFixed(1) : null;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Credit Card Balance', value: balance, setter: setBalance, placeholder: '6,000', prefix: '$' },
          { label: 'APR (%)', value: apr, setter: setApr, placeholder: '21', prefix: '%' },
          { label: 'Min Payment %', value: minPct, setter: setMinPct, placeholder: '2', prefix: '' },
          { label: 'Min Fixed Amount', value: minFixed, setter: setMinFixed, placeholder: '25', prefix: '$' },
        ].map(({ label, value, setter, placeholder, prefix }) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
            <div className="relative">
              {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>}
              <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
                className={`w-full ${prefix ? 'pl-6' : 'pl-3'} pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100`} />
            </div>
          </div>
        ))}
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Minimum Payoff
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-red-50 border border-red-100 rounded-xl p-5">
            <p className="text-sm text-red-600 font-semibold mb-3">Minimum Payments = The Trap</p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-xs text-gray-500 mb-1">Years to Pay Off</p>
                <p className="text-xl font-bold text-red-700">{years}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Total Interest</p>
                <p className="text-xl font-bold text-red-700">${fmt(result.totalInterest)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Total Paid</p>
                <p className="text-xl font-bold text-red-700">${fmt(result.totalPaid)}</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm text-gray-600">
            You'd pay <strong className="text-red-600">${fmt(result.totalInterest)}</strong> in interest — that's {((result.totalInterest / (parseFloat(balance) || 1)) * 100).toFixed(0)}% of your original balance in interest alone.
          </div>
        </div>
      )}
    </div>
  );
}
