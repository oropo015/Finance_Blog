'use client';

import { useState } from 'react';

type Expense = { label: string; key: string };

const EXPENSE_ROWS: Expense[] = [
  { label: 'Rent / Mortgage', key: 'rent' },
  { label: 'Utilities', key: 'utilities' },
  { label: 'Groceries', key: 'groceries' },
  { label: 'Transportation', key: 'transport' },
  { label: 'Insurance', key: 'insurance' },
  { label: 'Subscriptions', key: 'subscriptions' },
  { label: 'Dining Out', key: 'dining' },
  { label: 'Entertainment', key: 'entertainment' },
  { label: 'Personal Care', key: 'personal' },
  { label: 'Other', key: 'other' },
];

type ExpenseMap = Record<string, string>;

function pct(part: number, total: number) {
  if (!total) return '0.0';
  return ((part / total) * 100).toFixed(1);
}

export default function MonthlyBudgetCalculator() {
  const [income, setIncome] = useState('');
  const [expenses, setExpenses] = useState<ExpenseMap>({});
  const [result, setResult] = useState<{ total: number; remaining: number; rate: string } | null>(null);

  const totalExpenses = EXPENSE_ROWS.reduce((sum, r) => sum + (parseFloat(expenses[r.key] || '0') || 0), 0);

  const calculate = () => {
    const inc = parseFloat(income) || 0;
    const remaining = inc - totalExpenses;
    setResult({
      total: totalExpenses,
      remaining,
      rate: pct(Math.max(0, remaining), inc),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Monthly Take-Home Income</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="4,500"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">Monthly Expenses</p>
        <div className="space-y-2.5">
          {EXPENSE_ROWS.map((row) => (
            <div key={row.key} className="flex items-center gap-3">
              <label className="text-sm text-gray-600 w-36 flex-shrink-0">{row.label}</label>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input
                  type="number"
                  value={expenses[row.key] || ''}
                  onChange={(e) => setExpenses((prev) => ({ ...prev, [row.key]: e.target.value }))}
                  placeholder="0"
                  className="w-full pl-6 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={calculate}
        className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors"
      >
        Calculate Budget
      </button>

      {result && (
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total Expenses</p>
            <p className="text-xl font-bold text-gray-900">${result.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
          <div className={`border rounded-xl p-4 text-center ${result.remaining >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
            <p className="text-xs text-gray-500 mb-1">Remaining</p>
            <p className={`text-xl font-bold ${result.remaining >= 0 ? 'text-green-700' : 'text-red-600'}`}>
              {result.remaining < 0 ? '-' : ''}${Math.abs(result.remaining).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className={`border rounded-xl p-4 text-center ${parseFloat(result.rate) >= 20 ? 'bg-green-50 border-green-100' : 'bg-amber-50 border-amber-100'}`}>
            <p className="text-xs text-gray-500 mb-1">Savings Rate</p>
            <p className={`text-xl font-bold ${parseFloat(result.rate) >= 20 ? 'text-green-700' : 'text-amber-700'}`}>{result.rate}%</p>
          </div>
        </div>
      )}
    </div>
  );
}
