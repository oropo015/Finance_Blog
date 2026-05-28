'use client';

import { useState } from 'react';

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SideHustleProfitCalculator() {
  const [revenue, setRevenue] = useState('');
  const [expenses, setExpenses] = useState('');
  const [hours, setHours] = useState('');
  const [result, setResult] = useState<{ grossProfit: number; seTax: number; netProfit: number; hourlyRate: number } | null>(null);

  const calculate = () => {
    const r = parseFloat(revenue) || 0;
    const e = parseFloat(expenses) || 0;
    const h = parseFloat(hours) || 0;
    const grossProfit = r - e;
    const seTax = grossProfit > 0 ? grossProfit * 0.9235 * 0.153 : 0;
    const netProfit = grossProfit - seTax;
    const hourlyRate = h > 0 ? netProfit / h : 0;
    setResult({ grossProfit, seTax, netProfit, hourlyRate });
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Monthly Revenue', value: revenue, setter: setRevenue, placeholder: '2,000', prefix: '$' },
        { label: 'Monthly Business Expenses', value: expenses, setter: setExpenses, placeholder: '400', prefix: '$' },
        { label: 'Hours Worked/Month', value: hours, setter: setHours, placeholder: '20', prefix: '' },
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
        Calculate Profit
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Net Monthly Profit (after SE tax)</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.netProfit)}</p>
            {hours && <p className="text-sm text-green-600 mt-1">Effective hourly rate: <strong>${fmt(result.hourlyRate)}/hr</strong></p>}
          </div>
          <div className="space-y-2">
            {[
              { label: 'Gross Profit', value: result.grossProfit, color: 'gray', sign: '' },
              { label: 'Self-Employment Tax (15.3%)', value: result.seTax, color: 'red', sign: '−' },
            ].map(({ label, value, color, sign }) => (
              <div key={label} className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-lg">
                <span className="text-sm text-gray-700">{label}</span>
                <span className={`text-sm font-bold ${color === 'red' ? 'text-red-600' : 'text-gray-900'}`}>{sign}${fmt(value)}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 text-center">Quarterly estimated taxes may be required if you expect to owe $1,000+.</p>
        </div>
      )}
    </div>
  );
}
