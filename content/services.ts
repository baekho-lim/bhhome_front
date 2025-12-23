// Detailed services content
export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  idealFor: string[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  deliverables: string[];
  techStack: string[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export const services: ServiceDetail[] = [
  {
    id: "mvp-sprint",
    slug: "mvp-sprint",
    title: "MVP Sprint",
    tagline: "4주 안에 시장에 나가세요",
    description:
      "아이디어를 검증 가능한 제품으로 빠르게 전환합니다. 핵심 기능에 집중하여 4주 만에 실제 사용자를 만날 수 있는 MVP를 만듭니다. 기획, 디자인, 개발, 배포까지 원스톱으로 진행됩니다.",
    duration: "4주",
    idealFor: [
      "시장 검증이 급한 스타트업",
      "투자 유치를 위한 프로토타입이 필요한 팀",
      "새로운 사업 아이템을 테스트하려는 기업",
      "빠른 실험과 피봇이 필요한 프로젝트",
    ],
    process: [
      {
        step: 1,
        title: "스코프 정의 (1–2일)",
        description:
          "요구사항을 정리하고 4주 내 구현 가능한 핵심 기능을 정의합니다. PRD-lite 문서와 IA/Flow를 작성합니다.",
      },
      {
        step: 2,
        title: "디자인 & 설계 (Week 1)",
        description:
          "핵심 화면의 UX/UI를 설계합니다. 와이어프레임과 프로토타입으로 빠르게 방향을 확정합니다.",
      },
      {
        step: 3,
        title: "개발 (Week 2–3)",
        description:
          "백엔드와 프론트엔드를 동시에 개발합니다. 매주 데모로 진행 상황을 공유하고 피드백을 반영합니다.",
      },
      {
        step: 4,
        title: "QA & 배포 (Week 4)",
        description:
          "테스트와 버그 수정 후 프로덕션에 배포합니다. 계측 도구를 설치하고 다음 실험 백로그를 정리합니다.",
      },
    ],
    deliverables: [
      "동작하는 웹/앱 MVP",
      "PRD-lite 문서",
      "기술 문서 및 코드 저장소",
      "배포된 프로덕션 환경",
      "운영 가이드",
      "다음 실험 백로그",
    ],
    techStack: ["Next.js", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Vercel", "AWS"],
    faq: [
      {
        question: "앱도 4주 안에 가능한가요?",
        answer:
          "React Native로 iOS/Android 동시 개발이 가능합니다. 단, 복잡한 네이티브 기능은 추가 시간이 필요할 수 있습니다.",
      },
      {
        question: "디자인은 포함인가요?",
        answer:
          "기본 UI 템플릿은 포함입니다. 커스텀 디자인이 필요하면 디자이너 Add-on을 추가하세요.",
      },
    ],
  },
  {
    id: "automation-sprint",
    slug: "automation-sprint",
    title: "Automation Sprint",
    tagline: "반복 업무를 없애세요",
    description:
      "수동으로 처리하던 반복 업무를 자동화하여 시간과 비용을 절감합니다. 데이터 처리, 알림 발송, 리포트 생성, API 연동 등 다양한 업무를 자동화합니다.",
    duration: "1–2주",
    idealFor: [
      "반복적인 수동 작업에 시간을 쏟는 팀",
      "여러 툴/서비스를 연동해야 하는 경우",
      "데이터 정리와 리포트 작성에 지친 팀",
      "운영 비용을 줄이고 싶은 기업",
    ],
    process: [
      {
        step: 1,
        title: "업무 분석 (1–2일)",
        description:
          "현재 업무 프로세스를 분석하고 자동화 가능한 영역을 식별합니다. ROI가 높은 항목부터 우선순위를 정합니다.",
      },
      {
        step: 2,
        title: "플로우 설계 (1–2일)",
        description:
          "자동화 플로우를 설계합니다. 트리거, 액션, 예외 처리를 정의하고 시각화합니다.",
      },
      {
        step: 3,
        title: "구현 (3–7일)",
        description:
          "스크립트, 봇, 워크플로우를 개발합니다. n8n, Zapier, 또는 커스텀 코드를 활용합니다.",
      },
      {
        step: 4,
        title: "테스트 & 인수인계 (1–2일)",
        description:
          "실제 데이터로 테스트하고, 모니터링 대시보드와 운영 가이드를 제공합니다.",
      },
    ],
    deliverables: [
      "자동화된 워크플로우",
      "모니터링 대시보드",
      "에러 알림 시스템",
      "운영/수정 가이드",
      "플로우 문서",
    ],
    techStack: ["Python", "n8n", "Zapier", "Slack API", "Google Sheets API", "AWS Lambda", "Airtable"],
    faq: [
      {
        question: "어떤 업무를 자동화할 수 있나요?",
        answer:
          "데이터 수집/정리, 이메일/알림 발송, 리포트 생성, API 연동, 파일 처리, 반복적인 입력 작업 등 대부분의 정형화된 업무가 가능합니다.",
      },
      {
        question: "기존 툴과 연동이 되나요?",
        answer:
          "네, Slack, 노션, 구글 시트, 에어테이블, 카페24, 쇼피파이 등 대부분의 서비스와 API 연동이 가능합니다.",
      },
    ],
  },
  {
    id: "build-ticket",
    slug: "build-ticket",
    title: "빌드 티켓",
    tagline: "필요할 때 빠르게",
    description:
      "소규모 기능 추가, 버그 수정, 성능 개선 등 작은 작업을 티켓 단위로 처리합니다. 별도의 계약 없이 필요할 때마다 요청하세요.",
    duration: "4시간 / 티켓",
    idealFor: [
      "빠른 버그 수정이 필요한 경우",
      "소규모 기능 추가/수정",
      "성능 최적화가 필요한 경우",
      "코드 리뷰와 개선이 필요한 경우",
    ],
    process: [
      {
        step: 1,
        title: "요청 접수",
        description: "이메일이나 메신저로 요청 내용을 전달합니다.",
      },
      {
        step: 2,
        title: "견적 확인",
        description: "4시간 내 처리 가능 여부와 비용을 확인합니다.",
      },
      {
        step: 3,
        title: "작업 진행",
        description: "결제 후 작업을 진행하고, 완료 시 결과물을 전달합니다.",
      },
    ],
    deliverables: [
      "요청된 기능/수정 사항 반영",
      "코드 커밋 및 배포",
      "간단한 작업 리포트",
    ],
    techStack: ["프로젝트에 따라 다름"],
    faq: [
      {
        question: "4시간이 넘으면 어떻게 되나요?",
        answer:
          "예상 소요 시간을 미리 안내드립니다. 4시간 이상이면 추가 티켓 또는 별도 견적을 제안합니다.",
      },
      {
        question: "긴급 요청도 가능한가요?",
        answer:
          "가능합니다. 긴급 요청은 50% 할증이 적용될 수 있습니다.",
      },
    ],
  },
  {
    id: "website-pack",
    slug: "website-pack",
    title: "Website Launch Pack",
    tagline: "비즈니스의 첫인상",
    description:
      "비즈니스를 위한 프리미엄 웹사이트를 빠르게 제작합니다. 브랜딩, 반응형 디자인, SEO 최적화까지 한 번에 해결합니다.",
    duration: "1–2주",
    idealFor: [
      "새로운 비즈니스/브랜드 런칭",
      "기존 웹사이트 리뉴얼",
      "랜딩 페이지가 필요한 마케팅 캠페인",
      "포트폴리오/회사 소개 사이트",
    ],
    process: [
      {
        step: 1,
        title: "요구사항 정리 (1일)",
        description:
          "브랜드 가이드, 콘텐츠, 레퍼런스를 수집하고 사이트 구조를 정의합니다.",
      },
      {
        step: 2,
        title: "디자인 (2–3일)",
        description:
          "메인 페이지 시안을 제작하고, 확정 후 서브 페이지를 디자인합니다.",
      },
      {
        step: 3,
        title: "개발 (4–7일)",
        description:
          "반응형으로 퍼블리싱하고, CMS 연동이 필요하면 설정합니다.",
      },
      {
        step: 4,
        title: "SEO & 배포 (1–2일)",
        description:
          "메타 태그, 구조화 데이터를 적용하고 도메인 연결 후 배포합니다.",
      },
    ],
    deliverables: [
      "반응형 웹사이트",
      "SEO 최적화",
      "호스팅 설정",
      "도메인 연결",
      "CMS 연동 (선택)",
      "관리 가이드",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Sanity/Contentful", "Vercel", "Google Analytics"],
    faq: [
      {
        question: "도메인과 호스팅은 포함인가요?",
        answer:
          "설정은 포함이지만, 도메인 비용과 호스팅 비용은 별도입니다. Vercel 무료 플랜으로 시작할 수 있습니다.",
      },
      {
        question: "직접 수정할 수 있나요?",
        answer:
          "CMS 연동 시 직접 콘텐츠를 수정할 수 있습니다. 사용법 가이드를 제공합니다.",
      },
    ],
  },
];
