import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Badge from "./Badge";
import type { CaseStudy } from "@/content/cases";

interface CaseCardProps {
  caseStudy: CaseStudy;
}

export default function CaseCard({ caseStudy }: CaseCardProps) {
  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      className="group block bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 hover:border-slate-300"
    >
      {/* Thumbnail placeholder */}
      <div className="relative aspect-[16/10] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              {caseStudy.client[0]}
            </div>
            <p className="mt-3 text-sm font-medium text-slate-500">
              {caseStudy.client}
            </p>
          </div>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="primary">{caseStudy.industry}</Badge>
          <Badge variant="outline">{caseStudy.duration}</Badge>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {caseStudy.title}
        </h3>

        {/* Summary */}
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
          {caseStudy.summary}
        </p>

        {/* Results preview */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex gap-4">
            {caseStudy.results.slice(0, 2).map((result, index) => (
              <div key={index}>
                <p className="text-lg font-bold text-indigo-600">
                  {result.value}
                </p>
                <p className="text-xs text-slate-500">{result.metric}</p>
              </div>
            ))}
          </div>
          <span className="flex items-center gap-1 text-sm font-medium text-slate-400 group-hover:text-indigo-600 transition-colors">
            자세히
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
