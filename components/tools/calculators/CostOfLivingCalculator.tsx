'use client';

import { useState } from 'react';

const CITY_INDEX: Record<string, { label: string; index: number }> = {
  nyc: { label: 'New York City, NY', index: 187 },
  sf: { label: 'San Francisco, CA', index: 182 },
  boston: { label: 'Boston, MA', index: 162 },
  la: { label: 'Los Angeles, CA', index: 157 },
  chicago: { label: 'Chicago, IL', index: 107 },
  miami: { label: 'Miami, FL', index: 123 },
  seattle: { label: 'Seattle, WA', index: 150 },
  denver: { label: 'Denver, CO', index: 121 },
  austin: { label: 'Austin, TX', index: 95 },
  dallas: { label: 'Dallas, TX', index: 101 },
  phoenix: { label: 'Phoenix, AZ', index: 99 },
  atlanta: { label: 'Atlanta, GA', index: 100 },
  nashville: { label: 'Nashville, TN', index: 98 },
  charlotte: { label: 'Charlotte, NC', index: 96 },
  columbus: { label: 'Columbus, OH', index: 87 },
  indianapolis: { label: 'Indianapolis, IN', index: 84 },
};

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function CostOfLivingCalculator() {
  const [salary, setSalary] = useState('');
  const [origin, setOrigin] = useState('austin');
  const [destination, setDestination] = useState('nyc');
  const [result, setResult] = useState<{ equivalent: number; difference: number; pct: number } | null>(null);

  const calculate = () => {
    const s = parseFloat(salary) || 0;
    const orig = CITY_INDEX[origin]?.index || 100;
    const dest = CITY_INDEX[destination]?.index || 100;
    const equivalent = s * (dest / orig);
    setResult({ equivalent, difference: equivalent - s, pct: ((dest / orig) - 1) * 100 });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Annual Salary</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="80,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current City</label>
        <select value={origin} onChange={(e) => setOrigin(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 bg-white">
          {Object.entries(CITY_INDEX).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Destination City</label>
        <select value={destination} onChange={(e) => setDestination(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 bg-white">
          {Object.entries(CITY_INDEX).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Compare Cities
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className={`border rounded-xl p-5 ${result.difference > 0 ? 'bg-amber-50 border-amber-100' : 'bg-green-50 border-green-100'}`}>
            <p className={`text-sm font-medium mb-1 ${result.difference > 0 ? 'text-amber-700' : 'text-green-700'}`}>
              Equivalent Salary in {CITY_INDEX[destination]?.label}
            </p>
            <p className={`text-3xl font-bold ${result.difference > 0 ? 'text-amber-800' : 'text-green-800'}`}>${fmt(result.equivalent)}</p>
            <p className={`text-sm mt-1 ${result.difference > 0 ? 'text-amber-600' : 'text-green-600'}`}>
              {result.difference > 0 ? `${result.pct.toFixed(0)}% more expensive` : `${Math.abs(result.pct).toFixed(0)}% less expensive`}
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm text-gray-600">
            COL index: <strong>{CITY_INDEX[origin]?.label}</strong> = {CITY_INDEX[origin]?.index} vs <strong>{CITY_INDEX[destination]?.label}</strong> = {CITY_INDEX[destination]?.index}
          </div>
        </div>
      )}
    </div>
  );
}
