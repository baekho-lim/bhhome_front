import type { Metadata } from "next";
import Section, { SectionHeader } from "@/components/Section";
import CaseCard from "@/components/CaseCard";
import Button from "@/components/Button";
import { caseStudies } from "@/content/cases";

export const metadata: Metadata = {
  title: "포트폴리오",
  description: "MVP 개발, 업무 자동화, 웹사이트 제작 프로젝트 사례를 확인하세요.",
};

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
              포트폴리오
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-slate-600 leading-relaxed">
              다양한 산업에서 MVP 개발, 업무 자동화, 웹사이트 제작을 진행했습니다.
              각 프로젝트의 도전과 해결 과정을 확인하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <Section background="white" size="lg">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy) => (
            <CaseCard key={caseStudy.id} caseStudy={caseStudy} />
          ))}
        </div>

        {/* More cases note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 rounded-full">
            <span className="text-slate-600">
              더 많은 사례가 궁금하시다면
            </span>
            <Button href="/contact" variant="ghost" size="sm">
              문의하기
            </Button>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gradient" size="lg">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            비슷한 프로젝트를 진행하고 싶으신가요?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            무료 상담을 통해 프로젝트 가능성을 논의해보세요.
          </p>
          <Button href="/contact" size="lg">
            무료 상담 신청
          </Button>
        </div>
      </Section>
    </>
  );
}
