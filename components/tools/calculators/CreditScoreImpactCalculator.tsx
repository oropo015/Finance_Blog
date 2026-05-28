'use client';

import { useState } from 'react';

const SCENARIOS = [
  { key: 'payoff', label: 'Pay off a credit card', impact: '+15 to +40', detail: 'Reduces utilization significantly' },
  { key: 'miss', label: 'Miss a payment (30+ days)', impact: '-80 to -110', detail: 'Payment history is 35% of your score' },
  { key: 'new_card', label: 'Open a new credit card', impact: '-5 to -10', detail: 'Hard inquiry + reduces avg account age' },
  { key: 'close_card', label: 'Close an old credit card', impact: '-5 to -15', detail: 'Increases utilization + shortens history' },
  { key: 'collections', label: 'Account sent to collections', impact: '-100 to -125', detail: 'Major derogatory mark, stays 7 years' },
  { key: 'auto_loan', label: 'Pay off an auto loan', impact: '+5 to +15', detail: 'Improves credit mix and on-time history' },
  { key: 'hard_inquiry', label: 'Apply for new loan/card', impact: '-5 to -10', detail: 'Each hard inquiry reduces score slightly' },
  { key: 'balance_down', label: 'Reduce balance 50% → 10%', impact: '+20 to +50', detail: 'Significant utilization improvement' },
];

export default function CreditScoreImpactCalculator() {
  const [score, setScore] = useState('720');
  const [selected, setSelected] = useState<string | null>(null);

  const scenario = SCENARIOS.find((s) => s.key === selected);
  const scoreNum = parseInt(score) || 720;

  const parseImpact = (impact: string) => {
    const match = impact.match(/([-+]\d+) to ([-+]\d+)/);
    if (!match) return { low: 0, high: 0 };
    return { low: parseInt(match[1]), high: parseInt(match[2]) };
  };

  const { low, high } = scenario ? parseImpact(scenario.impact) : { low: 0, high: 0 };
  const newLow = Math.max(300, Math.min(850, scoreNum + low));
  const newHigh = Math.max(300, Math.min(850, scoreNum + high));

  const getRating = (s: number) => {
    if (s >= 800) return { label: 'Exceptional', color: 'text-green-700' };
    if (s >= 740) return { label: 'Very Good', color: 'text-green-600' };
    if (s >= 670) return { label: 'Good', color: 'text-blue-600' };
    if (s >= 580) return { label: 'Fair', color: 'text-amber-600' };
    return { label: 'Poor', color: 'text-red-600' };
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Current Credit Score</label>
        <input type="number" value={score} onChange={(e) => setScore(e.target.value)} placeholder="720" min="300" max="850"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100" />
        <div className="flex items-center justify-between mt-1.5 text-xs text-gray-400">
          <span>300 (Poor)</span>
          <span className={`font-semibold ${getRating(scoreNum).color}`}>{getRating(scoreNum).label}</span>
          <span>850 (Exceptional)</span>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">Select a Scenario</p>
        <div className="space-y-2">
          {SCENARIOS.map((s) => (
            <button key={s.key} onClick={() => setSelected(s.key)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-colors ${selected === s.key ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200 hover:border-green-200'}`}>
              <span className="text-sm font-medium text-gray-800">{s.label}</span>
              <span className={`text-sm font-bold flex-shrink-0 ml-3 ${s.impact.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{s.impact}</span>
            </button>
          ))}
        </div>
      </div>

      {scenario && (
        <div className="bg-green-50 border border-green-100 rounded-xl p-5 pt-2">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Estimated New Score Range</p>
              <p className="text-2xl font-bold text-green-800">{newLow} – {newHigh}</p>
              <p className="text-xs text-green-600 mt-0.5">{scenario.detail}</p>
            </div>
            <div className="border-t border-green-200 pt-3 text-xs text-gray-500">
              Note: Actual impact varies based on your complete credit profile, account history, and other factors.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
