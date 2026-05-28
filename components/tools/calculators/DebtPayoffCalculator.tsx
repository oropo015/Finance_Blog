'use client';

import { useState } from 'react';

function calcPayoff(balance: number, apr: number, payment: number) {
  const r = apr / 100 / 12;
  let bal = balance;
  let months = 0;
  let totalInterest = 0;
  if (payment <= bal * r) return null;
  while (bal > 0.01 && months < 600) {
    const interest = bal * r;
    totalInterest += interest;
    bal = bal - (payment - interest);
    months++;
  }
  return { months, totalInterest };
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function DebtPayoffCalculator() {
  const [balance, setBalance] = useState('');
  const [apr, setApr] = useState('');
  const [payment, setPayment] = useState('');
  const [extra, setExtra] = useState('');
  const [result, setResult] = useState<{ base: { months: number; totalInterest: number } | null; with: { months: number; totalInterest: number } | null } | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const a = parseFloat(apr) || 0;
    const p = parseFloat(payment) || 0;
    const e = parseFloat(extra) || 0;
    const base = calcPayoff(b, a, p);
    const withExtra = e > 0 ? calcPayoff(b, a, p + e) : null;
    setResult({ base, with: withExtra });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Debt Balance', value: balance, setter: setBalance, placeholder: '8,000', prefix: '$' },
          { label: 'Annual Interest Rate (APR)', value: apr, setter: setApr, placeholder: '22', prefix: '%' },
          { label: 'Monthly Payment', value: payment, setter: setPayment, placeholder: '200', prefix: '$' },
          { label: 'Extra Monthly Payment', value: extra, setter: setExtra, placeholder: '50', prefix: '$' },
        ].map(({ label, value, setter, placeholder, prefix }) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>
              <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
                className="w-full pl-6 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
            </div>
          </div>
        ))}
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Payoff
      </button>

      {result?.base && (
        <div className="space-y-3 pt-2">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Current Payment</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-500">Months to payoff</p>
                <p className="text-xl font-bold text-gray-900">{result.base.months}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total interest</p>
                <p className="text-xl font-bold text-red-600">${fmt(result.base.totalInterest)}</p>
              </div>
            </div>
          </div>
          {result.with && (
            <div className="bg-green-50 border border-green-100 rounded-xl p-4">
              <p className="text-xs font-semibold text-green-600 mb-2">With Extra Payment</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500">Months to payoff</p>
                  <p className="text-xl font-bold text-green-700">{result.with.months}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Interest saved</p>
                  <p className="text-xl font-bold text-green-700">${fmt(result.base.totalInterest - result.with.totalInterest)}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {result?.base === null && <p className="text-sm text-red-600 text-center pt-2">Payment too low to cover monthly interest. Please increase your payment.</p>}
    </div>
  );
}
