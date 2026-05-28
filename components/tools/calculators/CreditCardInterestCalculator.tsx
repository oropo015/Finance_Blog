'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CreditCardInterestCalculator() {
  const [balance, setBalance] = useState('');
  const [apr, setApr] = useState('');
  const [payment, setPayment] = useState('');
  const [result, setResult] = useState<{ daily: number; monthly: number; dailyRate: number; towardPrincipal: number | null } | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const a = parseFloat(apr) || 0;
    const p = parseFloat(payment) || 0;
    const monthly = b * (a / 100 / 12);
    const daily = b * (a / 100 / 365);
    const towardPrincipal = p > 0 ? p - monthly : null;
    setResult({ daily, monthly, dailyRate: a / 365, towardPrincipal });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Current Balance', value: balance, setter: setBalance, placeholder: '4,000', prefix: '$' },
        { label: 'Annual Percentage Rate (APR)', value: apr, setter: setApr, placeholder: '24', prefix: '%' },
        { label: 'Monthly Payment (optional)', value: payment, setter: setPayment, placeholder: '100', prefix: '$' },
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
        Calculate Interest
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Monthly Interest</p>
              <p className="text-xl font-bold text-red-600">${fmt(result.monthly)}</p>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Daily Interest</p>
              <p className="text-xl font-bold text-amber-600">${fmt(result.daily)}</p>
            </div>
          </div>
          {result.towardPrincipal !== null && (
            <div className={`border rounded-xl p-4 ${result.towardPrincipal > 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
              <p className="text-xs text-gray-500 mb-1">Payment Toward Principal</p>
              <p className={`text-xl font-bold ${result.towardPrincipal > 0 ? 'text-green-700' : 'text-red-600'}`}>
                {result.towardPrincipal > 0 ? `$${fmt(result.towardPrincipal)}` : 'Payment doesn\'t cover interest!'}
              </p>
            </div>
          )}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs text-gray-500">Daily Periodic Rate (DPR): <strong className="text-gray-700">{result.dailyRate.toFixed(4)}%</strong></p>
          </div>
        </div>
      )}
    </div>
  );
}
