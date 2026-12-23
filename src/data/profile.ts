// 사이트 문구. 원칙 하나 — "이 문장을 다른 지원자 100명도 쓸 수 있는가?"
// 쓸 수 있으면 지우고, 실제 커밋·이슈로 확인되는 문장으로 바꾼다.
// 숫자는 여기 적지 않는다. 커밋 수는 전부 src/lib/github.ts 에서 온다

export const githubUrl = "https://github.com/jeonbinggu";
export const linkedinUrl = "https://www.linkedin.com/in/jeonbinggu";
export const email = "tinyjbk123@gmail.com";

// Hero 와 연락처가 같은 파일을 가리킨다. PDF 는 public/resume.pdf 에 둔다
export const resume = { href: "/resume.pdf", filename: "전병국_이력서.pdf" };

// 소개 섹션 문구. heading 한 줄 + body 문단 배열 — 문단 수는 자유
export const about = {
  heading: "문제를 재현할 수 있는 조건까지 좁힌 다음 고칩니다.",
  body: [
    "필름 카메라 서비스 Finders에서 웹과 Android·iOS 앱을 하나의 React 코드베이스로 만들어 출시하고 운영하고 있습니다. 화면을 만드는 일에서 시작했지만, 앱이 실제 기기에서 죽는 문제를 만나며 네이티브 빌드와 릴리즈 파이프라인까지 다루게 됐습니다.",
    "release 빌드에서만 앱이 종료되는 크래시를 R8의 코드 제거까지 거슬러 올라가 ProGuard 규칙 한 줄로 해결했고, CI에서 한 번도 성공한 적 없던 iOS 아카이브를 서명 단계까지 계측해 통과시켰습니다. 두 경우 모두 에러 메시지가 가리킨 곳이 실제 원인이 아니었습니다.",
    "그래서 추측보다 계측을 먼저 넣는 편입니다. 재현이 어려운 버그에는 회귀 테스트를 남기고, 다음 사람이 같은 벽에 부딪힐 지점에는 진단 로그를 지우지 않고 둡니다.",
  ],
};

export const skills = [
  {
    group: "프론트엔드",
    items: ["React", "TypeScript", "TanStack Query", "Zustand", "Axios"],
  },
  { group: "앱", items: ["Capacitor", "Xcode", "Gradle", "Firebase"] },
  { group: "테스트·배포", items: ["Vitest", "Sentry", "GitHub Actions"] },
];

// result 에 커밋 수는 없다 — Work 가 GitHub API 값으로 앞에 붙인다
export const cases = [
  {
    kicker: "Mobile · Web · 2025.12 —",
    title: "Finders",
    desc: "필름 카메라 현상소 예약·커뮤니티 서비스. 로그인·회원가입·마이페이지와 앱 출시, 푸시 알림을 담당했습니다.",
    result: "Play Store · App Store · 운영 중",
    shotSrc: "/work/finders/landing.webp",
    metric: "findersCommits" as const,
    href: "/work/finders",
  },
  {
    kicker: "Web App · 2025.07 — 2026.03",
    title: "오메추",
    desc: "무엇을 먹을지 정해주는 메뉴 추천 서비스. 메인·온보딩·추천 결과와 위치 기반 맛집 화면을 담당했습니다.",
    result: "9개월 · 팀 4인",
    shotSrc: "/work/omechu/landing.webp",
    metric: "omechuCommits" as const,
    href: "/work/omechu",
  },
];

// 연락처와 푸터가 함께 쓴다. 이 목록 하나만 렌더해 링크가 두 번 나오지 않게 한다
export const contacts = [
  { label: "이메일", text: email, href: `mailto:${email}` },
  { label: "이력서", text: "PDF 다운로드", href: resume.href, download: resume.filename },
  { label: "GitHub", text: "github.com/jeonbinggu", href: githubUrl },
  { label: "LinkedIn", text: "linkedin.com/in/jeonbinggu", href: linkedinUrl },
];
