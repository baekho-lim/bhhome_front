import { ArrowRight, Clock, DollarSign, RefreshCw, Target, Github, ExternalLink, Users, Palette, Code2, ChevronRight } from "lucide-react";
import Section, { SectionHeader } from "@/components/Section";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import OfferCard from "@/components/OfferCard";
import GanttComparison from "@/components/GanttChart";
import CostComparison from "@/components/CostComparison";
import PricingCard from "@/components/PricingCard";
import FAQAccordion from "@/components/FAQAccordion";
import {
  heroContent,
  fitContent,
  offers,
  legoTeam,
  proofContent,
  processSteps,
  pricingContent,
  faqItems,
  contactContent,
  siteConfig,
} from "@/content/site";

// Icon mapping for pain points
const iconMap = {
  Clock,
  DollarSign,
  RefreshCw,
  Target,
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/50" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-indigo-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-purple-100/30 to-transparent rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full mb-8 animate-pulse-soft">
              <span className="w-2 h-2 bg-indigo-500 rounded-full" />
              <span className="text-sm font-medium text-indigo-700">
                {heroContent.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 tracking-tight leading-tight">
              {heroContent.headline.split("\n").map((line, i) => (
                <span key={i}>
                  {i === 0 ? (
                    <span className="gradient-text">{line}</span>
                  ) : (
                    line
                  )}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg sm:text-xl lg:text-2xl text-slate-600 max-w-2xl leading-relaxed">
              {heroContent.subheadline}
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button href="/contact" size="lg" icon={<ArrowRight size={20} />}>
                {heroContent.cta.primary}
              </Button>
              <Button href="/work" variant="outline" size="lg">
                {heroContent.cta.secondary}
              </Button>
            </div>

            {/* Social proof teaser */}
            <div className="mt-16 pt-8 border-t border-slate-200">
              <p className="text-sm text-slate-500 mb-4">신뢰할 수 있는 기술력</p>
              <div className="flex flex-wrap gap-6 items-center">
                <a
                  href={siteConfig.github.main}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <Github size={20} />
                  <span className="text-sm font-medium">GitHub</span>
                  <ExternalLink size={14} />
                </a>
                {proofContent.stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-xl font-bold text-slate-900">
                      {stat.value}
                    </span>
                    <span className="text-sm text-slate-500">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fit / Pain Points Section */}
      <Section id="fit" background="white">
        <SectionHeader
          title={fitContent.title}
          subtitle={fitContent.subtitle}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {fitContent.painPoints.map((point, index) => {
            const Icon = iconMap[point.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="group p-6 bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-red-500" size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {point.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Offers Section */}
      <Section id="offers" background="gradient">
        <SectionHeader
          badge="서비스"
          title="무엇을 도와드릴까요?"
          subtitle="MVP 개발부터 업무 자동화까지, 필요한 것만 선택하세요"
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 stagger-children">
          {offers.map((offer) => (
            <OfferCard
              key={offer.id}
              title={offer.title}
              duration={offer.duration}
              description={offer.description}
              features={offer.features}
              isPrimary={offer.isPrimary}
              badge={offer.badge}
              price={offer.price}
              note={offer.note}
            />
          ))}
        </div>
      </Section>

      {/* Comparison Section */}
      <Section id="comparison" background="white">
        <SectionHeader
          title="왜 더 빠르고 효율적인가요?"
          subtitle="전통적인 개발팀 구성 vs BH 방식을 비교해보세요"
        />

        <GanttComparison />
        <CostComparison />
      </Section>

      {/* Lego Team Section */}
      <Section id="lego" background="gray">
        <SectionHeader
          title={legoTeam.title}
          subtitle={legoTeam.subtitle}
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Engineer Add-on */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Code2 className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {legoTeam.engineer.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {legoTeam.engineer.pricing}
                </p>
              </div>
            </div>
            <p className="text-slate-600 mb-4">
              {legoTeam.engineer.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {legoTeam.engineer.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Designer Add-on */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Palette className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {legoTeam.designer.title}
              </h3>
            </div>

            <div className="space-y-4">
              {legoTeam.designer.tiers.map((tier, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-slate-200 text-sm font-bold text-slate-900">
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-900">
                        {tier.name}
                      </span>
                      <span className="text-indigo-600 font-bold">
                        {tier.price}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{tier.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Own Designer Note */}
        <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 lg:p-8 border border-indigo-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-indigo-200 flex items-center justify-center flex-shrink-0">
              <Users className="text-indigo-600" size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                {legoTeam.ownDesigner.title}
              </h4>
              <p className="text-slate-600">
                {legoTeam.ownDesigner.description}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Proof Section */}
      <Section id="proof" background="white">
        <SectionHeader
          title={proofContent.title}
          subtitle={proofContent.subtitle}
        />

        <div className="grid md:grid-cols-2 gap-8">
          {/* GitHub Links */}
          <div className="bg-slate-900 rounded-2xl p-6 lg:p-8 text-white">
            <div className="flex items-center gap-3 mb-6">
              <Github size={28} />
              <div>
                <h3 className="text-xl font-bold">
                  {proofContent.github.title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {proofContent.github.description}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {proofContent.github.links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{link.label}</span>
                    <ExternalLink
                      size={16}
                      className="text-slate-400 group-hover:text-white transition-colors"
                    />
                  </div>
                  <p className="text-sm text-slate-400">{link.description}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4">
            {proofContent.stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-200 flex items-center gap-6"
              >
                <div className="text-5xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-lg text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Process Section */}
      <Section id="process" background="gradient">
        <SectionHeader
          badge="프로세스"
          title="어떻게 진행되나요?"
          subtitle="투명하고 효율적인 프로세스로 진행합니다"
        />

        <div className="relative">
          {/* Timeline line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-200 via-indigo-400 to-indigo-200" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Step number */}
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-bold text-lg flex items-center justify-center shadow-lg mb-4 mx-auto lg:mx-0">
                  {step.step}
                </div>

                {/* Arrow (mobile) */}
                {index < processSteps.length - 1 && (
                  <div className="lg:hidden absolute left-1/2 -translate-x-1/2 top-14">
                    <ChevronRight
                      size={24}
                      className="text-indigo-300 rotate-90"
                    />
                  </div>
                )}

                <div className="text-center lg:text-left mt-4 lg:mt-0">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-2 leading-relaxed">
                    {step.description}
                  </p>
                  <Badge variant="outline">{step.duration}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section id="pricing" background="white">
        <SectionHeader
          title={pricingContent.title}
          subtitle={pricingContent.subtitle}
        />

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {pricingContent.packages.map((pkg) => (
              <PricingCard
                key={pkg.name}
                name={pkg.name}
                price={pkg.price}
                period={pkg.period}
                features={pkg.features}
                cta={pkg.cta}
                featured={pkg.featured}
              />
            ))}
          </div>

          <p className="mt-8 text-center text-slate-500">
            {pricingContent.note}
          </p>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq" background="gray">
        <SectionHeader title="자주 묻는 질문" />

        <div className="max-w-3xl mx-auto">
          <FAQAccordion items={faqItems} />
        </div>
      </Section>

      {/* Contact CTA Section */}
      <Section id="contact" background="dark" size="xl">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {contactContent.title}
          </h2>
          <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            {contactContent.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="secondary" size="lg">
              무료 상담 신청
            </Button>
            <Button
              href={`mailto:${contactContent.email}`}
              variant="outline"
              size="lg"
              className="!border-slate-600 !text-white hover:!bg-slate-800"
            >
              이메일 보내기
            </Button>
          </div>

          <p className="mt-8 text-slate-400">
            또는 직접 연락:{" "}
            <a
              href={`mailto:${contactContent.email}`}
              className="text-indigo-400 hover:text-indigo-300"
            >
              {contactContent.email}
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
