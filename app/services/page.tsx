import type { Metadata } from "next";
import { Check, ArrowRight } from "lucide-react";
import Section, { SectionHeader } from "@/components/Section";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import FAQAccordion from "@/components/FAQAccordion";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "서비스",
  description: "MVP Sprint, 업무 자동화, 빌드 티켓, 웹사이트 제작 서비스를 제공합니다.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="primary" size="md">
              서비스
            </Badge>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
              필요한 것만, 빠르게
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-slate-600 leading-relaxed">
              MVP 개발부터 업무 자동화까지. 복잡한 팀 빌딩 없이 핵심에 집중하여
              빠르게 결과물을 만들어냅니다.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      {services.map((service, index) => (
        <Section
          key={service.id}
          id={service.slug}
          background={index % 2 === 0 ? "white" : "gray"}
          size="lg"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Content */}
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <Badge variant="primary" size="md">
                {service.duration}
              </Badge>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
                {service.title}
              </h2>
              <p className="mt-2 text-xl text-indigo-600 font-medium">
                {service.tagline}
              </p>
              <p className="mt-6 text-slate-600 leading-relaxed">
                {service.description}
              </p>

              {/* Ideal for */}
              <div className="mt-8">
                <h3 className="font-semibold text-slate-900 mb-3">
                  이런 분께 추천합니다
                </h3>
                <ul className="space-y-2">
                  {service.idealFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button href="/contact" icon={<ArrowRight size={18} />}>
                  상담 신청
                </Button>
              </div>
            </div>

            {/* Process & Deliverables */}
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              {/* Process */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:p-8 shadow-lg mb-6">
                <h3 className="font-bold text-slate-900 mb-6">진행 과정</h3>
                <div className="space-y-4">
                  {service.process.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-bold text-sm flex items-center justify-center">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">
                          {step.title}
                        </h4>
                        <p className="text-sm text-slate-600 mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200 p-6 lg:p-8">
                <h3 className="font-bold text-slate-900 mb-4">산출물</h3>
                <div className="flex flex-wrap gap-2">
                  {service.deliverables.map((item, i) => (
                    <Badge key={i} variant="outline">
                      {item}
                    </Badge>
                  ))}
                </div>

                {/* Tech Stack */}
                <h3 className="font-bold text-slate-900 mt-6 mb-4">기술 스택</h3>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech, i) => (
                    <Badge key={i} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Service FAQ */}
          {service.faq.length > 0 && (
            <div className="mt-12 max-w-3xl mx-auto">
              <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
                {service.title} FAQ
              </h3>
              <FAQAccordion items={service.faq} />
            </div>
          )}
        </Section>
      ))}

      {/* CTA Section */}
      <Section background="dark" size="xl">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            어떤 서비스가 필요한지 모르겠다면?
          </h2>
          <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            30분 무료 상담으로 프로젝트에 맞는 서비스를 찾아드립니다.
          </p>
          <Button href="/contact" variant="secondary" size="lg">
            무료 상담 신청
          </Button>
        </div>
      </Section>
    </>
  );
}
