'use client';

import { useState } from 'react';

export default function SavingsRateCalculator() {
  const [income, setIncome] = useState('');
  const [savings, setSavings] = useState('');
  const [result, setResult] = useState<{ rate: number; label: string; color: string } | null>(null);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    const sav = parseFloat(savings) || 0;
    if (!inc) return;
    const rate = (sav / inc) * 100;
    let label = '';
    let color = '';
    if (rate < 5) { label = 'Below minimum — consider increasing contributions'; color = 'red'; }
    else if (rate < 10) { label = 'Developing — aim for 10%+'; color = 'amber'; }
    else if (rate < 20) { label = 'Good — on track for a comfortable retirement'; color = 'blue'; }
    else if (rate < 30) { label = 'Excellent — building wealth quickly'; color = 'green'; }
    else { label = 'Outstanding — on the path to financial independence'; color = 'green'; }
    setResult({ rate, label, color });
  };

  const colorMap: Record<string, string> = {
    red: 'bg-red-50 border-red-100 text-red-700',
    amber: 'bg-amber-50 border-amber-100 text-amber-700',
    blue: 'bg-blue-50 border-blue-100 text-blue-700',
    green: 'bg-green-50 border-green-100 text-green-700',
  };

  return (
    <div className="space-y-5">
      {[
        { label: 'Monthly After-Tax Income', value: income, setter: setIncome, placeholder: '5,000' },
        { label: 'Monthly Savings (all forms)', value: savings, setter: setSavings, placeholder: '750' },
      ].map(({ label, value, setter, placeholder }) => (
        <div key={label}>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
            <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder}
              className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
          </div>
        </div>
      ))}

      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Rate
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          <div className={`border rounded-xl p-5 ${colorMap[result.color]}`}>
            <p className="text-sm font-medium mb-1">Your Savings Rate</p>
            <p className="text-3xl font-bold mb-2">{result.rate.toFixed(1)}%</p>
            <p className="text-sm">{result.label}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Benchmarks</p>
            <div className="space-y-1.5 text-sm">
              {[['< 10%', 'Minimum', 'text-red-600'], ['10–19%', 'Good', 'text-blue-600'], ['20–29%', 'Excellent', 'text-green-600'], ['30%+', 'Outstanding', 'text-green-700']].map(([range, label, cls]) => (
                <div key={range} className="flex items-center justify-between">
                  <span className="text-gray-600">{range}</span>
                  <span className={`font-semibold ${cls}`}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
