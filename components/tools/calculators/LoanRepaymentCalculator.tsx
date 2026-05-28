'use client';

import { useState } from 'react';

function calcMonths(balance: number, apr: number, payment: number) {
  const r = apr / 100 / 12;
  if (r === 0) return balance / payment;
  if (payment <= balance * r) return Infinity;
  return Math.log(payment / (payment - balance * r)) / Math.log(1 + r);
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function LoanRepaymentCalculator() {
  const [balance, setBalance] = useState('');
  const [rate, setRate] = useState('');
  const [payment, setPayment] = useState('');
  const [result, setResult] = useState<{ months: number; totalInterest: number; totalPaid: number } | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const r = parseFloat(rate) || 0;
    const p = parseFloat(payment) || 0;
    const m = calcMonths(b, r, p);
    if (!isFinite(m)) { setResult(null); return; }
    const months = Math.ceil(m);
    const totalPaid = p * months;
    setResult({ months, totalInterest: totalPaid - b, totalPaid });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Outstanding Loan Balance', value: balance, setter: setBalance, placeholder: '20,000', prefix: '$' },
        { label: 'Annual Interest Rate', value: rate, setter: setRate, placeholder: '7', prefix: '%' },
        { label: 'Monthly Payment', value: payment, setter: setPayment, placeholder: '400', prefix: '$' },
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
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Repayment
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Months to Payoff</p>
            <p className="text-xl font-bold text-green-700">{result.months}</p>
            <p className="text-xs text-green-600 mt-1">{(result.months / 12).toFixed(1)} years</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Paid</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.totalPaid)}</p>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Interest</p>
            <p className="text-xl font-bold text-red-600">${fmt(result.totalInterest)}</p>
          </div>
        </div>
      )}
      {result === null && <p className="text-sm text-red-600 text-center">Payment too low to cover interest. Increase your payment.</p>}
    </div>
  );
}
