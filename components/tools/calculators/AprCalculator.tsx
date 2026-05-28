'use client';

import { useState } from 'react';

function calcAPR(principal: number, rate: number, fees: number, years: number) {
  const months = years * 12;
  const r = rate / 100 / 12;
  let payment = 0;
  if (r === 0) {
    payment = principal / months;
  } else {
    payment = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }
  const totalPaid = payment * months;
  const totalInterest = totalPaid - principal;
  const effectiveAPR = ((fees + totalInterest) / principal / years) * 100;
  return { payment, totalInterest, totalPaid, effectiveAPR };
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function AprCalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [fees, setFees] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calcAPR> | null>(null);

  const calculate = () => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) || 0;
    const f = parseFloat(fees) || 0;
    const y = parseFloat(years) || 0;
    setResult(calcAPR(p, r, f, y));
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Loan Amount', value: principal, setter: setPrincipal, placeholder: '10,000', prefix: '$' },
        { label: 'Stated Interest Rate (%)', value: rate, setter: setRate, placeholder: '8', prefix: '%' },
        { label: 'Total Fees', value: fees, setter: setFees, placeholder: '300', prefix: '$' },
        { label: 'Loan Term (years)', value: years, setter: setYears, placeholder: '3', prefix: '' },
      ].map(({ label, value, setter, placeholder, prefix }) => (
        <div key={label}>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
          <div className="relative">
            {prefix && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">{prefix}</span>}
            <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className={`w-full ${prefix ? 'pl-8' : 'pl-4'} pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100`} />
          </div>
        </div>
      ))}
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate APR
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Effective APR (with fees)</p>
            <p className="text-3xl font-bold text-green-800">{result.effectiveAPR.toFixed(2)}%</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Monthly Payment</p>
              <p className="text-lg font-bold text-gray-900">${fmt(result.payment)}</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Paid</p>
              <p className="text-lg font-bold text-gray-900">${fmt(result.totalPaid)}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Interest</p>
              <p className="text-lg font-bold text-red-600">${fmt(result.totalInterest)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
