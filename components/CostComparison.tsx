import { costComparison } from "@/content/site";
import { X, Check } from "lucide-react";

export default function CostComparison() {
  const { traditional, bh } = costComparison;

  return (
    <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mt-12">
      {/* Traditional */}
      <div className="relative bg-slate-50 rounded-2xl p-6 lg:p-8 border border-slate-200">
        <div className="absolute -top-3 left-6">
          <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-slate-600 bg-slate-200 rounded-full">
            일반적인 방식
          </span>
        </div>

        <h4 className="text-lg font-bold text-slate-900 mt-2 mb-4">
          {traditional.title}
        </h4>

        <div className="bg-white rounded-lg p-4 mb-6 border border-slate-100">
          <p className="text-sm text-slate-600 whitespace-pre-line font-mono">
            {traditional.formula}
          </p>
        </div>

        <ul className="space-y-3">
          {traditional.items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center mt-0.5">
                <X size={12} strokeWidth={3} />
              </span>
              <span className="text-slate-600 text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* BH */}
      <div className="relative bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 lg:p-8 border-2 border-indigo-200 shadow-lg">
        <div className="absolute -top-3 left-6">
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow">
            BH 방식
          </span>
        </div>

        <h4 className="text-lg font-bold text-indigo-900 mt-2 mb-4">
          {bh.title}
        </h4>

        <div className="bg-white/80 rounded-lg p-4 mb-6 border border-indigo-100">
          <p className="text-sm text-indigo-700 whitespace-pre-line font-mono">
            {bh.formula}
          </p>
        </div>

        <ul className="space-y-3">
          {bh.items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mt-0.5">
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="text-slate-700 text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
