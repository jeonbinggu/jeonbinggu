// 사이트 문구. 원칙 하나 — "이 문장을 다른 지원자 100명도 쓸 수 있는가?"
// 쓸 수 있으면 지우고, 실제 커밋·이슈로 확인되는 문장으로 바꾼다.
// 숫자는 여기 적지 않는다. 커밋 수는 전부 src/lib/github.ts 에서 온다

export const githubUrl = "https://github.com/jeonbinggu";
export const email = "tinyjbk123@gmail.com";

// Hero 와 연락처가 같은 파일을 가리킨다. PDF 는 public/resume.pdf 에 둔다
export const resume = { href: "/resume.pdf", filename: "전병국_이력서.pdf" };

// 소개 섹션 문구. heading 한 줄 + body 문단 배열 — 문단 수는 자유
export const about = {
  heading: "화면이 느리거나 앱이 멈추면 먼저 재현하고 측정해서 원인을 찾습니다.",
  body: [
    "이렇게 실시간 협업 도구의 렌더 시간을 줄였고, 웹으로 시작한 서비스를 Android와 iOS 앱으로도 출시했습니다.",
    "중요한 결정은 이유까지 문서로 남겨, 팀원이 코드의 맥락을 쉽게 이해할 수 있게 합니다.",
  ],
};

export const skills = [
  {
    group: "Frontend",
    items: ["React", "TypeScript", "TanStack Query", "Zustand", "Axios"],
  },
  { group: "App", items: ["Capacitor", "Gradle", "Firebase"] },
  { group: "Test & Deploy", items: ["Vitest", "GitHub Actions", "Vercel"] },
];

// 커밋 수·기간·팀 규모는 상세 페이지에만 둔다
export const cases = [
  {
    kicker: "Mobile · Web · 2025.12 —",
    title: "Finders",
    desc: "필름 카메라 현상소 예약·커뮤니티 서비스. 로그인·회원가입·마이페이지와 앱 출시, 푸시 알림을 담당했습니다.",
    shotSrc: "/work/finders/landing.webp",
    href: "/work/finders",
  },
  {
    kicker: "Web App · 2026.09 — 2026.12",
    title: "NOMOS",
    desc: "AI 코딩 에이전트의 질문을 담당자에게 보내고, 진행 상황을 팀이 함께 보는 협업 도구. 대시보드와 역할별 룸, 실시간 갱신을 담당했습니다.",
    shotSrc: "/work/nomos/landing.webp",
    href: "/work/nomos",
  },
  {
    kicker: "Web App · 2025.07 — 2026.03",
    title: "오메추",
    desc: "무엇을 먹을지 정해주는 메뉴 추천 서비스. 메인·온보딩·추천 결과와 위치 기반 맛집 화면을 담당했습니다.",
    shotSrc: "/work/omechu/landing.webp",
    href: "/work/omechu",
  },
];

// 연락처와 푸터가 함께 쓴다. 이 목록 하나만 렌더해 링크가 두 번 나오지 않게 한다
export const contacts = [
  { label: "이메일", text: email, href: `mailto:${email}` },
  { label: "이력서", text: "PDF 다운로드", href: resume.href, download: resume.filename },
  { label: "GitHub", text: "github.com/jeonbinggu", href: githubUrl },
];
