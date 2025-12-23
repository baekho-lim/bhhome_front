import { Check, Sparkles } from "lucide-react";
import Badge from "./Badge";
import Button from "./Button";

interface OfferCardProps {
  title: string;
  duration: string;
  description: string;
  features: string[];
  isPrimary?: boolean;
  badge?: string;
  price?: string;
  note?: string;
}

export default function OfferCard({
  title,
  duration,
  description,
  features,
  isPrimary = false,
  badge,
  price,
  note,
}: OfferCardProps) {
  return (
    <div
      className={`relative group rounded-2xl p-6 lg:p-8 transition-all duration-300 ${
        isPrimary
          ? "bg-white border-2 border-indigo-200 shadow-xl shadow-indigo-100/50 hover:shadow-2xl hover:shadow-indigo-200/50 hover:-translate-y-1"
          : "bg-white border border-slate-200 shadow-lg shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 hover:-translate-y-1"
      }`}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute -top-3 left-6">
          <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-lg">
            <Sparkles size={12} />
            {badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-xl lg:text-2xl font-bold text-slate-900">
            {title}
          </h3>
          <Badge variant={isPrimary ? "primary" : "outline"} size="md">
            {duration}
          </Badge>
        </div>
        {price && (
          <p className="text-2xl font-bold text-indigo-600 mt-2">{price}</p>
        )}
        <p className="text-slate-600 mt-3 leading-relaxed">{description}</p>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <span
              className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                isPrimary
                  ? "bg-indigo-100 text-indigo-600"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            <span className="text-slate-700">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Note */}
      {note && (
        <p className="text-sm text-slate-500 mb-6 p-3 bg-slate-50 rounded-lg">
          * {note}
        </p>
      )}

      {/* CTA */}
      <Button
        href="/contact"
        variant={isPrimary ? "primary" : "outline"}
        className="w-full"
      >
        자세히 알아보기
      </Button>
    </div>
  );
}
