import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Clock, Users, Layers } from "lucide-react";
import Section from "@/components/Section";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import { caseStudies } from "@/content/cases";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);
  if (!caseStudy) return { title: "Not Found" };

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>포트폴리오로 돌아가기</span>
          </Link>

          <div className="max-w-4xl">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="primary">{caseStudy.industry}</Badge>
              <Badge variant="outline">{caseStudy.duration}</Badge>
              {caseStudy.services.map((service, index) => (
                <Badge key={index} variant="default">
                  {service}
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              {caseStudy.title}
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed">
              {caseStudy.summary}
            </p>

            {/* Quick stats */}
            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              {caseStudy.results.map((result, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
                >
                  <p className="text-3xl font-bold gradient-text mb-1">
                    {result.value}
                  </p>
                  <p className="text-slate-600">{result.metric}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Thumbnail placeholder */}
      <Section background="gray" size="sm">
        <div className="aspect-[16/9] max-w-5xl mx-auto rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-4xl shadow-xl mb-4">
              {caseStudy.client[0]}
            </div>
            <p className="text-slate-500 font-medium">{caseStudy.client}</p>
          </div>
        </div>
      </Section>

      {/* Content */}
      <Section background="white" size="lg">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Challenge */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                    <Layers className="text-red-500" size={20} />
                  </span>
                  도전 과제
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <ExternalLink className="text-green-600" size={20} />
                  </span>
                  해결 방법
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>

              {/* Testimonial */}
              {caseStudy.testimonial && (
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100">
                  <blockquote className="text-lg text-slate-700 italic mb-6">
                    "{caseStudy.testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-200 flex items-center justify-center font-bold text-indigo-700">
                      {caseStudy.testimonial.author[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {caseStudy.testimonial.author}
                      </p>
                      <p className="text-sm text-slate-500">
                        {caseStudy.testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project info */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">프로젝트 정보</h3>
                <dl className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-slate-400" />
                    <div>
                      <dt className="text-xs text-slate-500">기간</dt>
                      <dd className="font-medium text-slate-900">
                        {caseStudy.duration}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users size={18} className="text-slate-400" />
                    <div>
                      <dt className="text-xs text-slate-500">클라이언트</dt>
                      <dd className="font-medium text-slate-900">
                        {caseStudy.client}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Layers size={18} className="text-slate-400" />
                    <div>
                      <dt className="text-xs text-slate-500">산업</dt>
                      <dd className="font-medium text-slate-900">
                        {caseStudy.industry}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Tech stack */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">기술 스택</h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.techStack.map((tech, index) => (
                    <Badge key={index} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2">비슷한 프로젝트가 필요하신가요?</h3>
                <p className="text-sm text-slate-300 mb-4">
                  무료 상담으로 시작하세요.
                </p>
                <Button
                  href="/contact"
                  variant="secondary"
                  className="w-full"
                >
                  상담 신청
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* More cases */}
      <Section background="gray" size="md">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">
            다른 프로젝트도 확인하세요
          </h2>
          <Button href="/work" variant="outline">
            전체 포트폴리오 보기
          </Button>
        </div>
      </Section>
    </>
  );
}
