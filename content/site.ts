// Site-wide content and copy
export const siteConfig = {
  name: "Baekho Lim",
  title: "baekho.io",
  description: "4주 안에 MVP를 런칭하고, 자동화로 운영비를 줄입니다.",
  email: "bh@baekho.io",
  github: {
    main: "https://github.com/serithemage",
    showcase: "https://github.com/serithemage/claude-code-infrastructure-showcase",
  },
};

export const navLinks = [
  { href: "/#hero", label: "홈" },
  { href: "/#fit", label: "문제" },
  { href: "/#offers", label: "서비스" },
  { href: "/#comparison", label: "비교" },
  { href: "/#process", label: "프로세스" },
  { href: "/#pricing", label: "가격" },
  { href: "/work", label: "포트폴리오" },
  { href: "/about", label: "소개" },
  { href: "/contact", label: "문의" },
];

export const heroContent = {
  badge: "월 3개 팀만 진행",
  headline: "4주 안에 MVP를 런칭하고,\n자동화로 운영비를 줄입니다.",
  subheadline:
    "기획부터 배포까지 원스톱. 복잡한 팀 빌딩 없이, 검증된 프로세스로 빠르게 시장에 나갑니다.",
  cta: {
    primary: "무료 상담 신청",
    secondary: "포트폴리오 보기",
  },
};

export const fitContent = {
  title: "이런 고민이 있으신가요?",
  subtitle: "스타트업과 소규모 팀이 겪는 공통적인 문제들",
  painPoints: [
    {
      icon: "Clock",
      title: "개발팀 구성에만 몇 달",
      description:
        "PM, 디자이너, 프론트엔드, 백엔드, 앱 개발자... 팀 빌딩만 3개월, 온보딩에 또 한 달.",
    },
    {
      icon: "DollarSign",
      title: "인건비가 녹아내림",
      description:
        "월 2,000만원씩 태우는데, 언제 출시될지 모름. 미팅과 조율에 시간만 흘러감.",
    },
    {
      icon: "RefreshCw",
      title: "반복 업무에 시간 낭비",
      description:
        "매일 같은 작업 수동으로 처리. 데이터 정리, 리포트 작성, 알림 발송... 자동화가 절실함.",
    },
    {
      icon: "Target",
      title: "빠른 검증이 필요",
      description:
        "아이디어가 맞는지 시장에서 확인하고 싶은데, 첫 버전 나오기까지 6개월은 너무 김.",
    },
  ],
};

export const offers = [
  {
    id: "mvp-sprint",
    title: "MVP Sprint",
    duration: "4주",
    description: "아이디어를 4주 안에 동작하는 제품으로. 시장 검증에 필요한 핵심 기능만 빠르게 구현합니다.",
    features: [
      "PRD-lite & 스코프 정의",
      "핵심 UX/UI 설계",
      "풀스택 개발 (웹/앱)",
      "배포 및 운영 환경 구축",
      "다음 실험 백로그 정리",
    ],
    isPrimary: true,
    badge: "가장 인기",
  },
  {
    id: "automation-sprint",
    title: "Automation Sprint",
    duration: "1–2주",
    description: "반복 업무를 자동화하여 운영 비용을 절감합니다. 데이터 처리, 알림, 리포트 생성 등.",
    features: [
      "업무 프로세스 분석",
      "자동화 플로우 설계",
      "스크립트/봇 개발",
      "모니터링 대시보드",
      "운영 가이드 제공",
    ],
    isPrimary: true,
  },
  {
    id: "build-ticket",
    title: "빌드 티켓",
    duration: "4시간",
    price: "50만–100만원",
    description: "빠른 수정, 기능 추가, 유지보수가 필요할 때. 소규모 작업을 티켓 단위로 처리합니다.",
    features: [
      "버그 수정 및 패치",
      "소규모 기능 추가",
      "성능 최적화",
      "코드 리뷰 및 개선",
    ],
    note: "Claude Code 월 $100 별도(필요 시)",
    isPrimary: false,
  },
  {
    id: "website-pack",
    title: "Website Launch Pack",
    duration: "1–2주",
    description: "비즈니스를 위한 프리미엄 웹사이트. 브랜딩, SEO, 반응형 디자인까지 한 번에.",
    features: [
      "맞춤형 디자인",
      "반응형 레이아웃",
      "SEO 최적화",
      "CMS 연동 (선택)",
      "호스팅 및 도메인 설정",
    ],
    isPrimary: false,
  },
];

export const traditionalGantt = {
  title: "일반적인 개발팀 (16주)",
  lanes: [
    { name: "PM/기획", start: 1, end: 16, color: "bg-slate-400" },
    { name: "UX/UI", start: 1, end: 6, color: "bg-purple-400", segments: [{ start: 7, end: 10, label: "수정" }] },
    { name: "Backend", start: 5, end: 14, color: "bg-blue-400" },
    { name: "Frontend", start: 5, end: 14, color: "bg-green-400" },
    { name: "iOS", start: 7, end: 16, color: "bg-orange-400" },
    { name: "Android", start: 7, end: 16, color: "bg-teal-400" },
    { name: "QA/Release", start: 13, end: 16, color: "bg-red-400" },
  ],
  totalWeeks: 16,
};

export const bhGantt = {
  title: "BH 방식 (4주)",
  lanes: [
    { name: "W1", tasks: ["스코프 확정", "PRD-lite", "IA/Flow"], color: "bg-indigo-500" },
    { name: "W2", tasks: ["핵심 UX", "백/프론트 동시 구현"], color: "bg-indigo-500" },
    { name: "W3", tasks: ["기능 완주", "자동화/운영 플로우"], color: "bg-indigo-500" },
    { name: "W4", tasks: ["QA/계측", "배포", "다음 실험 백로그"], color: "bg-indigo-500" },
  ],
};

export const costComparison = {
  traditional: {
    title: "일반 개발팀",
    formula: "월 인건비 × 인원 × 개월\n+ 커뮤니케이션/관리 비용",
    items: [
      "PM 1명 × 16주",
      "디자이너 1명 × 10주",
      "개발자 4명 × 12주",
      "QA 1명 × 4주",
      "미팅, 조율, 재작업 비용",
    ],
  },
  bh: {
    title: "BH 방식",
    formula: "프로젝트 고정가(스코프 합의)\n+ 빌드 티켓(유지보수/확장)\n+ Claude Code 월 $100(필요 시)",
    items: [
      "명확한 스코프 = 고정 비용",
      "추가 작업은 티켓 단위",
      "AI 도구 비용만 별도",
      "숨은 비용 없음",
    ],
  },
};

export const legoTeam = {
  title: "필요에 따라 팀을 확장하세요",
  subtitle: "모듈형 전문가 네트워크로 프로젝트 규모에 맞춰 유연하게 구성",
  engineer: {
    title: "시니어 엔지니어 Add-on",
    description: "분산 시스템, 대용량 트래픽, 인프라 전문가를 시간/티켓 단위로 투입",
    tags: ["분산 시스템", "고가용성", "대규모 트래픽", "인프라 최적화"],
    pricing: "시간/티켓 단위 협의",
  },
  designer: {
    title: "디자이너 Add-on",
    tiers: [
      {
        name: "Lite",
        price: "200–300만원",
        description: "기본 UI 컴포넌트, 와이어프레임, 간단한 시각 디자인",
      },
      {
        name: "Standard",
        price: "500만원",
        description: "풀 UI/UX 디자인, 프로토타입, 디자인 시스템 기초",
      },
      {
        name: "Premium",
        price: "1,000만원",
        description: "브랜딩, 풀 디자인 시스템, 모션/인터랙션 디자인",
      },
    ],
  },
  ownDesigner: {
    title: "이미 디자이너가 있으신가요?",
    description: "Figma, Sketch 등 디자인 파일을 받아 그대로 구현합니다. 디자인 비용 절감 가능.",
  },
};

export const proofContent = {
  title: "검증된 기술력",
  subtitle: "오픈소스 기여와 실제 프로젝트로 증명합니다",
  github: {
    title: "GitHub",
    description: "코드로 보여드립니다",
    links: [
      {
        label: "Main Profile",
        url: "https://github.com/serithemage",
        description: "오픈소스 기여 및 개인 프로젝트",
      },
      {
        label: "Infrastructure Showcase",
        url: "https://github.com/serithemage/claude-code-infrastructure-showcase",
        description: "Claude Code를 활용한 인프라 자동화 데모",
      },
    ],
  },
  stats: [
    { label: "완료 프로젝트", value: "50+" },
    { label: "평균 만족도", value: "4.9/5" },
    { label: "재의뢰율", value: "85%" },
  ],
};

export const processSteps = [
  {
    step: 1,
    title: "무료 상담",
    description: "30분 화상 미팅으로 프로젝트 방향과 가능성을 논의합니다.",
    duration: "30분",
  },
  {
    step: 2,
    title: "스코프 정의",
    description: "요구사항을 정리하고, 명확한 범위와 고정 비용을 제안합니다.",
    duration: "1–2일",
  },
  {
    step: 3,
    title: "계약 및 착수",
    description: "계약 후 바로 스프린트를 시작합니다. 매주 진행 상황을 공유합니다.",
    duration: "즉시",
  },
  {
    step: 4,
    title: "개발 & 리뷰",
    description: "주 단위로 데모하고 피드백을 반영합니다. 방향 수정이 빠릅니다.",
    duration: "2–4주",
  },
  {
    step: 5,
    title: "배포 & 인수인계",
    description: "프로덕션 배포 후 운영 가이드와 함께 인수인계합니다.",
    duration: "최종",
  },
];

export const pricingContent = {
  title: "투명한 가격 정책",
  subtitle: "숨은 비용 없이, 합의된 스코프에 따른 고정가",
  note: "정확한 견적은 무료 상담 후 스코프 정의 단계에서 제안드립니다.",
  packages: [
    {
      name: "MVP Sprint",
      price: "문의",
      period: "4주",
      features: [
        "풀스택 개발",
        "핵심 기능 구현",
        "배포 환경 구축",
        "주간 데모 & 리뷰",
        "운영 가이드 제공",
      ],
      cta: "상담 신청",
      featured: true,
    },
    {
      name: "빌드 티켓",
      price: "50만–100만원",
      period: "4시간",
      features: [
        "소규모 기능 추가",
        "버그 수정",
        "성능 개선",
        "코드 리뷰",
      ],
      cta: "티켓 구매",
      featured: false,
    },
  ],
};

export const faqItems = [
  {
    question: "어떤 기술 스택을 사용하나요?",
    answer:
      "프로젝트 요구사항에 따라 최적의 스택을 선택합니다. 주로 Next.js, React, TypeScript, Node.js, Python을 사용하며, AWS, Vercel, Supabase 등 모던 인프라를 활용합니다.",
  },
  {
    question: "4주 안에 정말 MVP가 나오나요?",
    answer:
      "네, 핵심 기능에 집중하면 가능합니다. 스코프 정의 단계에서 4주 내 가능한 범위를 명확히 합의합니다. 복잡한 기능은 단계별로 나눠 진행할 수 있습니다.",
  },
  {
    question: "디자인 없이도 진행할 수 있나요?",
    answer:
      "가능합니다. 기본 UI 템플릿으로 빠르게 시작하거나, 디자이너 Add-on을 추가할 수 있습니다. 이미 디자인이 있다면 파일을 받아 구현합니다.",
  },
  {
    question: "유지보수는 어떻게 하나요?",
    answer:
      "빌드 티켓으로 필요할 때마다 요청하시면 됩니다. 정기 유지보수 계약도 가능합니다. 인수인계 시 운영 가이드를 제공해 자체 관리도 가능합니다.",
  },
  {
    question: "Claude Code 비용은 왜 별도인가요?",
    answer:
      "AI 도구를 활용해 개발 속도를 높이고 비용을 절감합니다. 월 $100(약 13만원)의 투명한 비용으로, 필요한 경우에만 청구됩니다.",
  },
  {
    question: "계약금/중도금은 어떻게 되나요?",
    answer:
      "일반적으로 착수 시 50%, 완료 시 50%입니다. 프로젝트 규모에 따라 마일스톤별 분할 결제도 가능합니다.",
  },
];

export const contactContent = {
  title: "프로젝트를 시작하세요",
  subtitle: "30분 무료 상담으로 가능성을 확인하세요",
  email: "bh@baekho.io",
  calendly: "#", // placeholder
  formFields: [
    { name: "name", label: "이름", type: "text", required: true },
    { name: "email", label: "이메일", type: "email", required: true },
    { name: "company", label: "회사명", type: "text", required: false },
    { name: "service", label: "관심 서비스", type: "select", required: true,
      options: ["MVP Sprint", "Automation Sprint", "빌드 티켓", "Website Launch Pack", "기타"] },
    { name: "budget", label: "예산 범위", type: "select", required: false,
      options: ["500만원 미만", "500만–1,000만원", "1,000만–3,000만원", "3,000만원 이상", "논의 필요"] },
    { name: "message", label: "프로젝트 설명", type: "textarea", required: true },
  ],
};

export const footerContent = {
  copyright: "© 2024 Baekho Lim. All rights reserved.",
  links: [
    { label: "GitHub", href: "https://github.com/serithemage" },
    { label: "LinkedIn", href: "#" },
    { label: "이메일", href: "mailto:bh@baekho.io" },
  ],
};
