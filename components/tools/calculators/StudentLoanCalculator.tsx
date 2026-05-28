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

export default function StudentLoanCalculator() {
  const [balance, setBalance] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('10');
  const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null);

  const calculate = () => {
    const b = parseFloat(balance) || 0;
    const r = parseFloat(rate) || 0;
    const n = parseInt(years) * 12;
    const monthly = pmt(b, r, n);
    const total = monthly * n;
    setResult({ monthly, total, interest: total - b });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Total Loan Balance', value: balance, setter: setBalance, placeholder: '35,000', prefix: '$' },
        { label: 'Average Interest Rate', value: rate, setter: setRate, placeholder: '6.8', prefix: '%' },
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
        <label className="block text-sm font-semibold text-gray-700 mb-2">Repayment Term</label>
        <div className="grid grid-cols-3 gap-2">
          {['10', '20', '25'].map((y) => (
            <button key={y} onClick={() => setYears(y)}
              className={`py-2 rounded-xl text-sm font-semibold border transition-colors ${years === y ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
              {y} years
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
            <p className="text-xs text-gray-500 mb-1">Total Paid</p>
            <p className="text-xl font-bold text-gray-900">${fmt(result.total)}</p>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Interest</p>
            <p className="text-xl font-bold text-red-600">${fmt(result.interest)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
