import { ReactNode } from 'react';

export default function CalculatorCard({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="bg-gradient-to-br from-green-700 to-green-800 px-6 py-4">
        <p className="text-green-100 text-sm font-medium">Calculator</p>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}
