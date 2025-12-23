import { Check, Sparkles } from "lucide-react";
import Button from "./Button";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export default function PricingCard({
  name,
  price,
  period,
  features,
  cta,
  featured = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-6 lg:p-8 transition-all duration-300 ${
        featured
          ? "bg-gradient-to-br from-slate-900 to-slate-800 text-white scale-105 shadow-2xl shadow-slate-900/30"
          : "bg-white border border-slate-200 shadow-lg hover:shadow-xl"
      }`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-slate-900 bg-gradient-to-r from-amber-300 to-yellow-300 rounded-full shadow-lg">
            <Sparkles size={12} />
            추천
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3
          className={`text-xl font-bold mb-4 ${
            featured ? "text-white" : "text-slate-900"
          }`}
        >
          {name}
        </h3>
        <div className="flex items-baseline justify-center gap-1">
          <span
            className={`text-4xl lg:text-5xl font-bold ${
              featured ? "text-white" : "text-slate-900"
            }`}
          >
            {price}
          </span>
        </div>
        <p className={`mt-2 ${featured ? "text-slate-300" : "text-slate-500"}`}>
          {period}
        </p>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <span
              className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                featured
                  ? "bg-indigo-500 text-white"
                  : "bg-indigo-100 text-indigo-600"
              }`}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            <span className={featured ? "text-slate-200" : "text-slate-600"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        href="/contact"
        variant={featured ? "secondary" : "outline"}
        className="w-full"
      >
        {cta}
      </Button>
    </div>
  );
}
