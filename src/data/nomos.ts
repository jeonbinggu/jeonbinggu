// /work/nomos 상세 페이지 콘텐츠. 문구·수치는 지시서 원문 그대로 옮겼다 — 근거 없는 내용을 더하지 않는다

export const nomos = {
  title: "NOMOS",
  lead: "AI 코딩 에이전트의 질문을 답할 사람에게 보내고, 여러 에이전트의 진행 상황을 팀이 실시간으로 함께 보는 협업 도구입니다.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "TanStack Query",
    "TanStack Virtual",
    "WebSocket",
    "Tailwind CSS",
    "Vitest",
  ],
  links: [
    {
      label: "레포지토리",
      href: "https://github.com/Capstone-NOMOS/frontend",
    },
    {
      label: "성능 측정 기록",
      href: "https://github.com/Capstone-NOMOS/frontend/blob/develop/docs/perf-room-feed.md",
    },
  ],
  facts: [
    { label: "PERIOD", value: "2026.09 — 2026.12" },
    { label: "TEAM", value: "3인 · 프론트엔드 담당" },
    { label: "TYPE", value: "캡스톤 디자인" },
  ],
  // 데스크톱 웹이라 가로형 — 첫 장은 전체 폭, 나머지 두 장은 아래에 나란히
  wideShots: true,
  shots: [
    { label: "대시보드", src: "/work/nomos/dashboard.webp" },
    { label: "역할 룸의 질문 카드", src: "/work/nomos/room.webp" },
    { label: "팀별 질문 라우팅 규칙 설정", src: "/work/nomos/routing.webp" },
  ],
  overview:
    "에이전트가 개발 중에 던지는 질문은 정작 답할 사람이 아닌, 에이전트를 실행한 사람에게 갑니다. NOMOS는 질문을 PM·프론트엔드·백엔드 담당자에게 바로 전달하고, 답을 에이전트에게 돌려줍니다. 구현에는 Claude Code를 함께 사용했습니다.",
  scope: [
    {
      no: "01",
      title: "대시보드 · 역할별 룸",
      desc: "에이전트 상태와 태스크, 질문과 답변을 한곳에서 보는 화면을 만들었습니다.",
    },
    {
      no: "02",
      title: "실시간 갱신",
      desc: "서버의 변경 신호를 받아 필요한 데이터만 다시 읽도록 연결했습니다.",
    },
    {
      no: "03",
      title: "질문 전달",
      desc: "질문을 다른 담당자에게 넘기는 기능과 팀별 전달 규칙 설정 화면을 만들었습니다.",
    },
    {
      no: "04",
      title: "긴 목록 성능 개선",
      desc: "룸 피드의 불필요한 렌더를 없애고, 활동 로그는 화면에 보이는 줄만 그리게 했습니다.",
    },
  ],
  // 비어 있으면 TAKEAWAYS 섹션이 렌더되지 않는다
  takeaways: [] as { no: string; body: string }[],
};

export const nomosTroubles = [
  {
    no: "01",
    tag: "React · 렌더 성능 · #104",
    title: "새 줄 하나에 피드 전체가 다시 그려지던 문제",
    blocks: [
      {
        label: "문제",
        body: "룸 피드가 길어지면 1초마다 도는 타이머와 새 메시지 하나에도 모든 줄이 다시 그려졌습니다.",
      },
      {
        label: "원인",
        body: "타이머 상태가 피드 전체를 감싼 컴포넌트에 있었습니다. 새 줄이 오면 페이지 경계가 한 칸씩 밀려, 내용이 같은 줄도 새 객체로 바뀌었습니다.",
      },
      {
        label: "해결",
        body: "타이머를 작은 컴포넌트로 분리했습니다. 줄은 위치 대신 id로 비교해 이전 객체를 재사용하고, memo로 바뀐 줄만 그리게 했습니다.",
      },
    ],
    result: {
      head: ["500줄 피드의 렌더 시간", "변경 전", "변경 후"],
      rows: [
        ["타이머 1회", "138.4ms", "0.1ms"],
        ["새 줄 1개 도착", "167.3ms", "3.4ms"],
      ],
      note: "더미 데이터, 프로덕션 프로파일링 빌드, React 커밋 시간 5회 중앙값. 룸은 처음에 50줄을 불러오며, 500줄은 이전 기록을 펼친 상태입니다.",
    },
    code: "const byId = new Map(\n  old.pages.flatMap((p) => p.messages).map((m) => [m.id, m]),\n);\n\nconst messages = page.messages.map((m) => {\n  const was = byId.get(m.id);\n  return was ? replaceEqualDeep(was, m) : m;\n});",
  },
  {
    no: "02",
    tag: "WebSocket · TanStack Query · #40 · #103",
    title: "실시간 연결이 끊겨도 화면이 멈추지 않게 하기",
    blocks: [
      {
        label: "문제",
        body: "4~5초마다 서버에 다시 묻는 방식은 변화가 없어도 요청을 보냈습니다. 반대로 WebSocket에만 의존하면 연결이 끊긴 동안의 변화를 놓칠 수 있었습니다.",
      },
      {
        label: "해결",
        body: "서버는 무엇이 바뀌었는지만 알리고, 화면은 해당 쿼리만 다시 읽습니다. 연결 중에는 30초 주기로 확인하고, 끊기면 원래 주기로 돌아갑니다. 다시 연결되면 열린 화면을 한 번 새로 읽습니다.",
      },
      {
        label: "흐름",
        body: "서버 변경 → WebSocket 신호 → 해당 쿼리 무효화 → 화면 갱신",
      },
      {
        label: "결과",
        body: "연결된 상태에서 대시보드와 활동 화면을 3번 왕복할 때 요청이 39건에서 0건으로 줄었습니다. (로컬 개발 모드, 30초 이내 기준)",
      },
    ],
    code: "export function livePoll(ms: number) {\n  return () => (connected ? FALLBACK_POLL_MS : ms);\n}",
  },
];
