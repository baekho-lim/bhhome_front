// Case studies / portfolio content
export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  duration: string;
  services: string[];
  thumbnail: string;
  summary: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
  }[];
  techStack: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    slug: "fintech-mvp",
    title: "핀테크 스타트업 MVP",
    client: "FinFlow",
    industry: "핀테크",
    duration: "4주",
    services: ["MVP Sprint", "디자이너 Add-on (Lite)"],
    thumbnail: "/cases/fintech.jpg",
    summary: "개인 자산 관리 앱의 MVP를 4주 만에 런칭하여 초기 투자 유치에 성공",
    challenge:
      "시드 라운드 투자를 위해 동작하는 프로토타입이 필요했지만, 개발팀 구성에만 2개월 이상 소요될 것으로 예상되었습니다. 투자 미팅까지 6주밖에 남지 않은 상황.",
    solution:
      "핵심 기능(계좌 연동, 자산 시각화, 목표 설정)에 집중하여 4주 스프린트로 웹앱 MVP를 개발. 플레이드 API 연동과 직관적인 대시보드 UI를 구현했습니다.",
    results: [
      { metric: "개발 기간", value: "4주" },
      { metric: "초기 사용자", value: "500명" },
      { metric: "시드 투자", value: "5억원 유치" },
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "Plaid API", "Vercel"],
    testimonial: {
      quote:
        "6개월 걸릴 줄 알았던 MVP가 4주 만에 나왔습니다. 투자자 미팅에서 실제 동작하는 제품을 보여줄 수 있었던 게 결정적이었어요.",
      author: "김OO",
      role: "FinFlow 대표",
    },
  },
  {
    id: "2",
    slug: "ecommerce-automation",
    title: "이커머스 운영 자동화",
    client: "StyleHub",
    industry: "이커머스",
    duration: "2주",
    services: ["Automation Sprint"],
    thumbnail: "/cases/ecommerce.jpg",
    summary: "주문 처리, 재고 관리, CS 응대를 자동화하여 운영 인력 50% 절감",
    challenge:
      "월 5,000건 이상의 주문을 처리하며, 재고 관리와 고객 응대에 3명의 상근 인력이 필요했습니다. 성장과 함께 운영 비용이 급증하는 구조.",
    solution:
      "주문 접수→배송 연동→재고 동기화 파이프라인 자동화. 자주 묻는 질문 자동 응답 봇 구축. 일일 리포트 자동 생성 및 슬랙 알림 시스템 구현.",
    results: [
      { metric: "운영 인력", value: "3명→1.5명" },
      { metric: "주문 처리 시간", value: "70% 단축" },
      { metric: "CS 응답 시간", value: "평균 2분" },
    ],
    techStack: ["Python", "n8n", "Slack API", "카페24 API", "AWS Lambda"],
    testimonial: {
      quote:
        "매일 반복하던 작업들이 알아서 돌아가니까, 이제 마케팅과 상품 기획에 집중할 수 있게 됐어요.",
      author: "박OO",
      role: "StyleHub 운영팀장",
    },
  },
  {
    id: "3",
    slug: "saas-dashboard",
    title: "B2B SaaS 대시보드",
    client: "DataPulse",
    industry: "데이터/애널리틱스",
    duration: "6주",
    services: ["MVP Sprint", "디자이너 Add-on (Standard)", "시니어 엔지니어 Add-on"],
    thumbnail: "/cases/saas.jpg",
    summary: "실시간 데이터 대시보드 SaaS의 첫 버전을 6주 만에 런칭",
    challenge:
      "기존 BI 도구가 너무 복잡해서 비개발자가 사용하기 어렵다는 고객 피드백. 간단하면서도 실시간 데이터 시각화가 가능한 새로운 제품이 필요했습니다.",
    solution:
      "드래그앤드롭 대시보드 빌더와 실시간 데이터 연동 기능 구현. 시니어 엔지니어와 협업하여 대용량 데이터 처리 아키텍처 설계. 직관적인 UI로 온보딩 시간 최소화.",
    results: [
      { metric: "베타 사용자", value: "30개 기업" },
      { metric: "평균 온보딩", value: "15분" },
      { metric: "MRR", value: "1,500만원" },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "WebSocket", "AWS"],
    testimonial: {
      quote:
        "복잡한 BI 도구 대신 누구나 쓸 수 있는 대시보드를 원했는데, 기대 이상의 결과물이 나왔습니다.",
      author: "이OO",
      role: "DataPulse CTO",
    },
  },
];

export const caseCategories = [
  { id: "all", label: "전체" },
  { id: "mvp", label: "MVP" },
  { id: "automation", label: "자동화" },
  { id: "website", label: "웹사이트" },
];
