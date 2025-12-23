"use client";

import { useState } from "react";
import { Mail, MessageSquare, Clock, Calendar, Send, CheckCircle } from "lucide-react";
import Section from "@/components/Section";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import { contactContent, siteConfig, offers } from "@/content/site";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a static UI - just show success state
    setFormSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="primary" size="md">
              문의
            </Badge>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
              {contactContent.title}
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-slate-600 leading-relaxed">
              {contactContent.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <Section background="white" size="lg">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            {/* Email */}
            <a
              href={`mailto:${contactContent.email}`}
              className="block bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                  <Mail className="text-indigo-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">이메일</h3>
                  <p className="text-indigo-600">{contactContent.email}</p>
                </div>
              </div>
            </a>

            {/* Response time */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                  <Clock className="text-slate-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">응답 시간</h3>
                  <p className="text-slate-600">영업일 기준 24시간 이내</p>
                </div>
              </div>
            </div>

            {/* Calendly placeholder */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <Calendar className="text-indigo-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">화상 미팅</h3>
                  <p className="text-slate-600">30분 무료 상담</p>
                </div>
              </div>
              <Button href="#" variant="outline" className="w-full">
                미팅 예약하기
              </Button>
              <p className="text-xs text-slate-500 mt-3 text-center">
                * Calendly 연동 예정
              </p>
            </div>

            {/* Capacity note */}
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
              <div className="flex items-start gap-3">
                <MessageSquare className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-amber-800">월 3개 팀만 진행</h4>
                  <p className="text-sm text-amber-700 mt-1">
                    품질 유지를 위해 동시 진행 프로젝트를 제한합니다.
                    빠른 문의를 권장드립니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200 shadow-lg">
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    문의가 접수되었습니다!
                  </h2>
                  <p className="text-slate-600 mb-6">
                    영업일 기준 24시간 이내에 답변드리겠습니다.
                  </p>
                  <Button onClick={() => setFormSubmitted(false)} variant="outline">
                    새 문의하기
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">
                    프로젝트 문의하기
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          이름 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                          placeholder="홍길동"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          이메일 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                          placeholder="hello@example.com"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        회사명
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                        placeholder="회사명 (선택)"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Service */}
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          관심 서비스 <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
                        >
                          <option value="">선택해주세요</option>
                          {offers.map((offer) => (
                            <option key={offer.id} value={offer.id}>
                              {offer.title}
                            </option>
                          ))}
                          <option value="other">기타</option>
                        </select>
                      </div>

                      {/* Budget */}
                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          예산 범위
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white"
                        >
                          <option value="">선택해주세요 (선택)</option>
                          <option value="under500">500만원 미만</option>
                          <option value="500to1000">500만–1,000만원</option>
                          <option value="1000to3000">1,000만–3,000만원</option>
                          <option value="over3000">3,000만원 이상</option>
                          <option value="discuss">논의 필요</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        프로젝트 설명 <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-none"
                        placeholder="프로젝트에 대해 간단히 설명해주세요. 목표, 기간, 요구사항 등을 포함해주시면 더 정확한 상담이 가능합니다."
                      />
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <p className="text-sm text-slate-500">
                        또는{" "}
                        <a
                          href={`mailto:${contactContent.email}`}
                          className="text-indigo-600 hover:text-indigo-700"
                        >
                          {contactContent.email}
                        </a>
                        으로 직접 연락주세요.
                      </p>
                      <Button type="submit" size="lg" icon={<Send size={18} />}>
                        문의 보내기
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* Quick links */}
      <Section background="gray" size="md">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            더 알아보기
          </h2>
          <p className="text-slate-600 mb-8">
            문의 전에 서비스와 포트폴리오를 먼저 확인해보세요.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/services" variant="outline">
              서비스 보기
            </Button>
            <Button href="/work" variant="outline">
              포트폴리오 보기
            </Button>
            <Button href={siteConfig.github.main} variant="outline">
              GitHub
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
