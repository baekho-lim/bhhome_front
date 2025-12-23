import type { Metadata } from "next";
import { Github, Linkedin, Mail, Code2, Zap, Users, Target } from "lucide-react";
import Section, { SectionHeader } from "@/components/Section";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import { siteConfig, proofContent } from "@/content/site";

export const metadata: Metadata = {
  title: "소개",
  description: "Baekho Lim - MVP 개발과 업무 자동화 전문 개발자입니다.",
};

const values = [
  {
    icon: Zap,
    title: "속도",
    description:
      "빠른 실행이 핵심입니다. 완벽함보다 검증 가능한 결과물을 먼저 만들고, 피드백으로 개선합니다.",
  },
  {
    icon: Target,
    title: "집중",
    description:
      "핵심에 집중합니다. 불필요한 기능을 줄이고, 정말 필요한 것만 빠르게 구현합니다.",
  },
  {
    icon: Code2,
    title: "품질",
    description:
      "빠르다고 대충 만들지 않습니다. 확장 가능하고 유지보수하기 좋은 코드를 작성합니다.",
  },
  {
    icon: Users,
    title: "투명성",
    description:
      "숨기는 것 없이 진행합니다. 비용, 일정, 제약사항을 솔직하게 공유합니다.",
  },
];

const experience = [
  {
    period: "2020 – 현재",
    title: "프리랜서 / 독립 개발자",
    description: "스타트업 MVP 개발, 업무 자동화, 기술 컨설팅",
  },
  {
    period: "2017 – 2020",
    title: "시니어 소프트웨어 엔지니어",
    description: "대규모 서비스 백엔드 개발, 팀 리드",
  },
  {
    period: "2014 – 2017",
    title: "소프트웨어 엔지니어",
    description: "웹/앱 풀스택 개발",
  },
];

const techCategories = [
  {
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Python", "Go", "PostgreSQL", "Redis"],
  },
  {
    name: "Cloud & DevOps",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Terraform"],
  },
  {
    name: "Automation",
    items: ["n8n", "Zapier", "Python Scripts", "Slack Bot", "OpenAI API"],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <Badge variant="primary" size="md">
                소개
              </Badge>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
                안녕하세요,
                <br />
                <span className="gradient-text">{siteConfig.name}</span>입니다
              </h1>
              <p className="mt-6 text-lg lg:text-xl text-slate-600 leading-relaxed">
                스타트업의 아이디어를 빠르게 제품으로 만들고, 반복 업무를
                자동화하여 비즈니스 효율을 높이는 일을 합니다.
              </p>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                복잡한 팀 빌딩 없이, 검증된 프로세스로 4주 안에 MVP를 런칭할 수
                있도록 도와드립니다.
              </p>

              {/* Social links */}
              <div className="mt-8 flex gap-4">
                <a
                  href={siteConfig.github.main}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={22} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={22} />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="w-12 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail size={22} />
                </a>
              </div>
            </div>

            {/* Profile image placeholder */}
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center overflow-hidden shadow-2xl">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-5xl mx-auto shadow-xl">
                    BH
                  </div>
                  <p className="mt-6 text-slate-600 font-medium">
                    {siteConfig.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    Software Engineer
                  </p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
                <p className="text-sm text-slate-500">월 3개 팀만 진행</p>
                <p className="text-2xl font-bold gradient-text">Limited</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <Section background="white">
        <SectionHeader
          title="일하는 방식"
          subtitle="빠르고 집중적으로, 그러나 품질은 타협하지 않습니다"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-white rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Experience */}
      <Section background="gray">
        <SectionHeader
          title="경험"
          subtitle="10년 이상의 소프트웨어 개발 경험"
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-slate-200" />

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-12">
                  {/* Dot */}
                  <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-white border-4 border-indigo-500" />

                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                    <Badge variant="outline" size="md">
                      {exp.period}
                    </Badge>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-slate-600">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Tech Stack */}
      <Section background="white">
        <SectionHeader
          title="기술 스택"
          subtitle="프로젝트에 따라 최적의 기술을 선택합니다"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200"
            >
              <h3 className="font-bold text-slate-900 mb-4">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item, i) => (
                  <Badge key={i} variant="default">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section background="gradient">
        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {proofContent.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-5xl lg:text-6xl font-bold gradient-text">
                {stat.value}
              </p>
              <p className="mt-2 text-lg text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="dark" size="xl">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            함께 일하고 싶으신가요?
          </h2>
          <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            프로젝트에 대해 이야기 나눠보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="secondary" size="lg">
              상담 신청
            </Button>
            <Button
              href={siteConfig.github.main}
              variant="outline"
              size="lg"
              className="!border-slate-600 !text-white hover:!bg-slate-800"
              icon={<Github size={20} />}
            >
              GitHub 보기
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
