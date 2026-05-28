'use client';

import { useState } from 'react';

const DEBT_ROWS = [
  { label: 'Mortgage / Rent', key: 'mortgage' },
  { label: 'Car Loan', key: 'car' },
  { label: 'Student Loans', key: 'student' },
  { label: 'Credit Cards (min)', key: 'cc' },
  { label: 'Personal Loan', key: 'personal' },
  { label: 'Other Debt', key: 'other' },
];

export default function DebtToIncomeCalculator() {
  const [income, setIncome] = useState('');
  const [debts, setDebts] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ dti: number; frontEnd: number } | null>(null);

  const totalDebt = DEBT_ROWS.reduce((s, r) => s + (parseFloat(debts[r.key] || '0') || 0), 0);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    if (!inc) return;
    const dti = (totalDebt / inc) * 100;
    const frontEnd = ((parseFloat(debts.mortgage || '0') || 0) / inc) * 100;
    setResult({ dti, frontEnd });
  };

  const getDtiColor = (dti: number) => {
    if (dti < 28) return 'green';
    if (dti < 36) return 'blue';
    if (dti < 43) return 'amber';
    return 'red';
  };

  const getDtiLabel = (dti: number) => {
    if (dti < 28) return 'Excellent — strong borrower profile';
    if (dti < 36) return 'Good — qualifies for most loans';
    if (dti < 43) return 'Acceptable — limited loan options';
    return 'High — may be denied for most loans';
  };

  const colorMap: Record<string, string> = {
    green: 'bg-green-50 border-green-100 text-green-700',
    blue: 'bg-blue-50 border-blue-100 text-blue-700',
    amber: 'bg-amber-50 border-amber-100 text-amber-700',
    red: 'bg-red-50 border-red-100 text-red-700',
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gross Monthly Income (before tax)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="6,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">Monthly Debt Payments</p>
        <div className="space-y-2.5">
          {DEBT_ROWS.map((row) => (
            <div key={row.key} className="flex items-center gap-3">
              <label className="text-sm text-gray-600 w-40 flex-shrink-0">{row.label}</label>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input type="number" value={debts[row.key] || ''} onChange={(e) => setDebts((p) => ({ ...p, [row.key]: e.target.value }))} placeholder="0"
                  className="w-full pl-6 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate DTI
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className={`border rounded-xl p-5 ${colorMap[getDtiColor(result.dti)]}`}>
            <p className="text-sm font-medium mb-1">Back-End DTI (All Debt)</p>
            <p className="text-3xl font-bold mb-2">{result.dti.toFixed(1)}%</p>
            <p className="text-sm">{getDtiLabel(result.dti)}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-1">Front-End DTI (Housing Only)</p>
            <p className="text-lg font-bold text-gray-800">{result.frontEnd.toFixed(1)}%</p>
            <p className="text-xs text-gray-500 mt-1">Ideal: below 28%</p>
          </div>
        </div>
      )}
    </div>
  );
}
