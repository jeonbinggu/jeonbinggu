import type { ReactNode } from "react";

// 시안이 섹션 머리를 두 가지로만 쓴다.
// 1) 영문 라벨 자체가 제목인 형태 — EXPERTISE / SELECTED WORK
export default function SectionHead({ children }: { children: ReactNode }) {
  return <h2 className="font-mono text-lg tracking-[0.1em] text-accent">{children}</h2>;
}

// 2) 라벨이 왼쪽 170px 컬럼에 서는 형태 — ABOUT / ACTIVITY.
//    좁은 폭에서는 라벨이 본문 위로 올라간다
export function LabelRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-[170px_1fr] md:gap-10">
      <p className="font-mono text-lg tracking-[0.1em] text-accent">{label}</p>
      <div>{children}</div>
    </div>
  );
}
