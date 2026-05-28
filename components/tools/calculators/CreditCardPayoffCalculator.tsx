'use client';

import { useState } from 'react';

function calcPayoff(balance: number, apr: number, payment: number) {
  const r = apr / 100 / 12;
  let bal = balance;
  let months = 0;
  let totalInterest = 0;
  if (r > 0 && payment <= bal * r) return null;
  while (bal > 0.01 && months < 1200) {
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

export default function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState('');
  const [apr, setApr] = useState('');
  const [payment, setPayment] = useState('');
  const [result, setResult] = useState<{ res: ReturnType<typeof calcPayoff>; minResult: ReturnType<typeof calcPayoff> } | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const a = parseFloat(apr) || 0;
    const p = parseFloat(payment) || 0;
    const minPayment = Math.max(b * 0.02, 25);
    const res = calcPayoff(b, a, p);
    const minResult = calcPayoff(b, a, minPayment);
    setResult({ res, minResult });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Credit Card Balance', value: balance, setter: setBalance, placeholder: '5,000', prefix: '$' },
        { label: 'Annual Percentage Rate (APR)', value: apr, setter: setApr, placeholder: '24', prefix: '%' },
        { label: 'Monthly Payment', value: payment, setter: setPayment, placeholder: '200', prefix: '$' },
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
        Calculate Payoff
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          {result.res === null ? (
            <p className="text-sm text-red-600 text-center">Payment is too low to cover monthly interest. Please increase it.</p>
          ) : (
            <>
              <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-green-700 mb-2">Your Payment Plan</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Months to payoff</p>
                    <p className="text-xl font-bold text-gray-900">{result.res.months}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total interest</p>
                    <p className="text-xl font-bold text-green-700">${fmt(result.res.totalInterest)}</p>
                  </div>
                </div>
              </div>
              {result.minResult && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <p className="text-xs font-semibold text-red-600 mb-2">Minimum Payments Only</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-500">Months to payoff</p>
                      <p className="text-xl font-bold text-gray-700">{result.minResult.months}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total interest</p>
                      <p className="text-xl font-bold text-red-600">${fmt(result.minResult.totalInterest)}</p>
                    </div>
                  </div>
                  <p className="text-xs text-red-600 mt-2 font-semibold">
                    You save ${fmt(result.minResult.totalInterest - result.res.totalInterest)} by paying your amount vs minimums.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
