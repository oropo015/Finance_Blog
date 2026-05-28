'use client';

import { useState } from 'react';

type Card = { name: string; balance: string; limit: string };

export default function CreditUtilizationCalculator() {
  const [cards, setCards] = useState<Card[]>([
    { name: 'Card 1', balance: '', limit: '' },
    { name: 'Card 2', balance: '', limit: '' },
  ]);
  const [result, setResult] = useState<{ overall: number; cards: { name: string; util: number }[] } | null>(null);

  const addCard = () => setCards((p) => [...p, { name: `Card ${p.length + 1}`, balance: '', limit: '' }]);
  const updateCard = (i: number, field: keyof Card, val: string) =>
    setCards((p) => p.map((c, idx) => idx === i ? { ...c, [field]: val } : c));
  const removeCard = (i: number) => setCards((p) => p.filter((_, idx) => idx !== i));

  const calculate = () => {
    const totalBal = cards.reduce((s, c) => s + (parseFloat(c.balance) || 0), 0);
    const totalLim = cards.reduce((s, c) => s + (parseFloat(c.limit) || 0), 0);
    const overall = totalLim > 0 ? (totalBal / totalLim) * 100 : 0;
    const perCard = cards.map((c) => ({
      name: c.name,
      util: (parseFloat(c.limit) || 0) > 0 ? ((parseFloat(c.balance) || 0) / (parseFloat(c.limit) || 1)) * 100 : 0,
    }));
    setResult({ overall, cards: perCard });
  };

  const getColor = (u: number) => u <= 10 ? 'green' : u <= 30 ? 'blue' : u <= 50 ? 'amber' : 'red';
  const colorMap: Record<string, string> = {
    green: 'bg-green-50 border-green-200 text-green-700',
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    red: 'bg-red-50 border-red-200 text-red-700',
  };

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {cards.map((card, i) => (
          <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <input type="text" value={card.name} onChange={(e) => updateCard(i, 'name', e.target.value)}
                className="flex-1 text-sm font-semibold bg-transparent focus:outline-none text-gray-700" />
              {cards.length > 1 && <button onClick={() => removeCard(i)} className="text-xs text-gray-400 hover:text-red-500">✕</button>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[{ label: 'Balance', field: 'balance' as keyof Card }, { label: 'Credit Limit', field: 'limit' as keyof Card }].map(({ label, field }) => (
                <div key={field}>
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                    <input type="number" value={card[field]} onChange={(e) => updateCard(i, field, e.target.value)} placeholder="0"
                      className="w-full pl-5 pr-2 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 bg-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={addCard} className="text-sm text-green-700 font-semibold hover:text-green-800">+ Add Card</button>
      <button onClick={calculate} className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors">
        Calculate Utilization
      </button>
      {result && (
        <div className="space-y-3 pt-2">
          <div className={`border rounded-xl p-5 ${colorMap[getColor(result.overall)]}`}>
            <p className="text-sm font-medium mb-1">Overall Utilization</p>
            <p className="text-3xl font-bold">{result.overall.toFixed(1)}%</p>
            <p className="text-sm mt-1">
              {result.overall <= 10 ? 'Excellent — keep it here' : result.overall <= 30 ? 'Good — within guidelines' : result.overall <= 50 ? 'Fair — try to pay down' : 'High — hurting your score'}
            </p>
          </div>
          <div className="space-y-2">
            {result.cards.map((c, i) => (
              <div key={i} className={`border rounded-lg px-4 py-2.5 flex items-center justify-between ${colorMap[getColor(c.util)]}`}>
                <span className="text-sm font-medium">{c.name}</span>
                <span className="font-bold">{c.util.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
