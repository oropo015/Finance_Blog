'use client';

import { useState } from 'react';

function calcFederalTax(taxable: number, status: string): number {
  const brackets: Record<string, [number, number, number][]> = {
    single: [[0, 11600, 0.10], [11600, 47150, 0.12], [47150, 100525, 0.22], [100525, 191950, 0.24], [191950, 243725, 0.32], [243725, 609350, 0.35], [609350, Infinity, 0.37]],
    married: [[0, 23200, 0.10], [23200, 94300, 0.12], [94300, 201050, 0.22], [201050, 383900, 0.24], [383900, 487450, 0.32], [487450, 731200, 0.35], [731200, Infinity, 0.37]],
    hoh: [[0, 16550, 0.10], [16550, 63100, 0.12], [63100, 100500, 0.22], [100500, 191950, 0.24], [191950, 243700, 0.32], [243700, 609350, 0.35], [609350, Infinity, 0.37]],
  };
  const b = brackets[status] || brackets.single;
  let tax = 0;
  for (const [low, high, rate] of b) {
    if (taxable <= low) break;
    tax += (Math.min(taxable, high) - low) * rate;
  }
  return tax;
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function NetIncomeCalculator() {
  const [income, setIncome] = useState('');
  const [status, setStatus] = useState('single');
  const [k401, setK401] = useState('');
  const [result, setResult] = useState<{ federalTax: number; fica: number; deductions: number; net: number; effectiveRate: number } | null>(null);

  const calculate = () => {
    const gross = parseFloat(income) || 0;
    const k = (parseFloat(k401) || 0) / 100 * gross;
    const standardDeductions: Record<string, number> = { single: 13850, married: 27700, hoh: 20800 };
    const taxable = Math.max(0, gross - k - (standardDeductions[status] || 13850));
    const federalTax = calcFederalTax(taxable, status);
    const fica = Math.min(gross, 160200) * 0.062 + gross * 0.0145;
    const net = gross - federalTax - fica - k;
    setResult({ federalTax, fica, deductions: k, net, effectiveRate: gross > 0 ? (federalTax / gross) * 100 : 0 });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Annual Gross Income</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="75,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Filing Status</label>
        <div className="grid grid-cols-3 gap-2">
          {[['single', 'Single'], ['married', 'Married'], ['hoh', 'Head of HH']].map(([val, label]) => (
            <button key={val} onClick={() => setStatus(val)}
              className={`py-2 rounded-xl text-xs font-semibold border transition-colors ${status === val ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">401k Contribution (%)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
          <input type="number" value={k401} onChange={(e) => setK401(e.target.value)} placeholder="0" min="0" max="100"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Take-Home Pay
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-5">
            <p className="text-sm text-green-700 font-medium mb-1">Estimated Annual Take-Home</p>
            <p className="text-3xl font-bold text-green-800">${fmt(result.net)}</p>
            <p className="text-sm text-green-600 mt-1">${fmt(result.net / 12)}/month · ${fmt(result.net / 26)}/biweekly</p>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Federal Income Tax', value: result.federalTax, note: `${result.effectiveRate.toFixed(1)}% effective rate` },
              { label: 'FICA (SS + Medicare)', value: result.fica, note: '7.65%' },
              { label: '401k Contribution', value: result.deductions, note: 'Pre-tax' },
            ].map(({ label, value, note }) => (
              <div key={label} className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-700">{label}</p>
                  <p className="text-xs text-gray-400">{note}</p>
                </div>
                <p className="text-sm font-bold text-red-600">−${fmt(value)}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 text-center">Estimate only. Does not include state tax or other deductions.</p>
        </div>
      )}
    </div>
  );
}
