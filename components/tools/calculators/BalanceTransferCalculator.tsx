'use client';

import { useState } from 'react';

function calcPayoff(balance: number, apr: number, payment: number, months: number) {
  const r = apr / 100 / 12;
  let bal = balance;
  let totalInterest = 0;
  for (let i = 0; i < months; i++) {
    if (bal <= 0) break;
    const interest = bal * r;
    totalInterest += interest;
    bal = Math.max(0, bal - (payment - interest));
  }
  return { totalInterest, remainingBalance: bal };
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function BalanceTransferCalculator() {
  const [balance, setBalance] = useState('');
  const [currentApr, setCurrentApr] = useState('');
  const [fee, setFee] = useState('3');
  const [promoPeriod, setPromoPeriod] = useState('18');
  const [payment, setPayment] = useState('');
  const [result, setResult] = useState<{ savings: number; transferFee: number; currentInterest: number; newInterest: number } | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const apr = parseFloat(currentApr) || 0;
    const f = parseFloat(fee) || 3;
    const p = parseInt(promoPeriod) || 18;
    const pmt = parseFloat(payment) || 0;
    const transferFee = b * f / 100;
    const currentCalc = calcPayoff(b, apr, pmt, p);
    const newCalc = { totalInterest: 0, remainingBalance: Math.max(0, b - pmt * p) };
    const savings = currentCalc.totalInterest - (newCalc.totalInterest + transferFee);
    setResult({ savings, transferFee, currentInterest: currentCalc.totalInterest, newInterest: newCalc.totalInterest + transferFee });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Current Balance', value: balance, setter: setBalance, placeholder: '6,000', prefix: '$' },
          { label: 'Current APR (%)', value: currentApr, setter: setCurrentApr, placeholder: '22', prefix: '%' },
          { label: 'Transfer Fee (%)', value: fee, setter: setFee, placeholder: '3', prefix: '%' },
          { label: 'Promo Period (months)', value: promoPeriod, setter: setPromoPeriod, placeholder: '18', prefix: '' },
          { label: 'Monthly Payment', value: payment, setter: setPayment, placeholder: '350', prefix: '$' },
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
        Calculate Savings
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className={`border rounded-xl p-5 ${result.savings > 0 ? 'bg-green-50 border-green-100' : 'bg-amber-50 border-amber-100'}`}>
            <p className={`text-sm font-medium mb-1 ${result.savings > 0 ? 'text-green-700' : 'text-amber-700'}`}>
              {result.savings > 0 ? 'Potential Savings' : 'Not Worth It'}
            </p>
            <p className={`text-3xl font-bold ${result.savings > 0 ? 'text-green-800' : 'text-amber-700'}`}>
              {result.savings > 0 ? `$${fmt(result.savings)}` : `−$${fmt(Math.abs(result.savings))}`}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Current Card Interest</p>
              <p className="text-lg font-bold text-red-600">${fmt(result.currentInterest)}</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Transfer Fee</p>
              <p className="text-lg font-bold text-gray-900">${fmt(result.transferFee)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
