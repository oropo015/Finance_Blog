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

export default function MortgagePaymentCalculator() {
  const [price, setPrice] = useState('');
  const [down, setDown] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('30');
  const [tax, setTax] = useState('');
  const [insurance, setInsurance] = useState('');
  const [result, setResult] = useState<{ loan: number; monthly: number; piti: number; total: number; interest: number; downPct: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(price) || 0;
    const d = parseFloat(down) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseInt(years) || 30;
    const loan = p - d;
    const monthly = pmt(loan, r, y * 12);
    const monthlyTax = (parseFloat(tax) || 0) / 12;
    const monthlyIns = (parseFloat(insurance) || 0) / 12;
    setResult({ loan, monthly, piti: monthly + monthlyTax + monthlyIns, total: monthly * y * 12, interest: monthly * y * 12 - loan, downPct: p > 0 ? (d / p) * 100 : 0 });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Home Price', value: price, setter: setPrice, placeholder: '350,000', prefix: '$' },
          { label: 'Down Payment', value: down, setter: setDown, placeholder: '70,000', prefix: '$' },
          { label: 'Annual Interest Rate', value: rate, setter: setRate, placeholder: '7', prefix: '%' },
          { label: 'Property Tax /yr', value: tax, setter: setTax, placeholder: '4,200', prefix: '$' },
          { label: 'Home Insurance /yr', value: insurance, setter: setInsurance, placeholder: '1,200', prefix: '$' },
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
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Loan Term</label>
          <div className="grid grid-cols-2 gap-2">
            {['15', '30'].map((y) => (
              <button key={y} onClick={() => setYears(y)}
                className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${years === y ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
                {y} years
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Payment
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm text-green-700 font-medium">Monthly P&I Payment</p>
                <p className="text-3xl font-bold text-green-800">${fmt(result.monthly)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-green-700 font-medium">Total PITI</p>
                <p className="text-2xl font-bold text-green-700">${fmt(result.piti)}</p>
              </div>
            </div>
            <p className="text-xs text-green-600">Down payment: {result.downPct.toFixed(1)}%{result.downPct < 20 ? ' (PMI may apply)' : ' (no PMI)'}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Loan Amount</p>
              <p className="text-lg font-bold text-gray-900">${fmt(result.loan)}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Interest</p>
              <p className="text-lg font-bold text-red-600">${fmt(result.interest)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
