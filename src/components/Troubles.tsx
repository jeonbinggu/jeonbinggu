"use client";

import { useId, useState } from "react";

export type Trouble = {
  no: string;
  tag: string;
  title: string;
  blocks: { label: string; body: string }[];
  // 측정 결과 표. note(측정 조건)는 표와 한 몸이라 생략할 수 없게 필수로 둔다
  result?: { head: string[]; rows: string[][]; note: string };
  code: string | null;
};

export default function Troubles({ items }: { items: Trouble[] }) {
  const [open, setOpen] = useState<number[]>([]);
  const baseId = useId();
  const anyOpen = open.length > 0;

  const toggle = (i: number) =>
    setOpen((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-3">
        {/* OVERVIEW · TAKEAWAYS 라벨과 같은 크기 */}
        <h2 className="font-mono text-lg tracking-[0.1em] text-accent">
          TROUBLESHOOTING
        </h2>

        <button
          type="button"
          onClick={() => setOpen(anyOpen ? [] : items.map((_, i) => i))}
          className="hairline-pill shrink-0 rounded-full px-4 py-[9px] text-xs text-ink-muted transition-colors hover:border-accent hover:text-accent"
        >
          {anyOpen ? "모두 접기" : "모두 펼치기"}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {items.map(({ no, tag, title, blocks, result, code }, i) => {
          const isOpen = open.includes(i);
          const panelId = `${baseId}-${i}`;

          return (
            <article key={no} className="glass overflow-hidden rounded-case">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="grid w-full grid-cols-[28px_1fr_32px] items-center gap-4 p-6 text-left md:grid-cols-[40px_1fr_32px] md:gap-5 md:px-7"
              >
                <span className="font-mono text-sm text-accent">{no}</span>

                <span className="flex min-w-0 flex-col gap-1.5">
                  <span className="text-lg leading-[1.35] tracking-heading text-pretty md:text-xl">
                    {title}
                  </span>
                  <span className="font-mono text-xs text-ink-subtle">
                    {tag}
                  </span>
                </span>

                <span
                  aria-hidden
                  className="hairline-pill flex size-8 items-center justify-center rounded-full text-sm text-ink-muted"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  className="flex flex-col gap-5 border-t border-ink/[0.06] px-6 pt-1 pb-7 md:pr-7 md:pl-[88px]"
                >
                  {blocks.map(({ label, body }) => (
                    <div
                      key={label}
                      className="grid gap-2 pt-5 md:grid-cols-[84px_1fr] md:gap-5"
                    >
                      {/* 증상·원인·해결 같은 한글 라벨이라 모노를 쓰지 않는다 */}
                      <p className="text-xs font-medium text-accent md:pt-1">
                        {label}
                      </p>
                      {/* 본문에 \n\n 로 문단을 나눠 두었다 */}
                      <p className="max-w-[62ch] text-base leading-[1.78] whitespace-pre-line text-ink-muted text-pretty">
                        {body}
                      </p>
                    </div>
                  ))}

                  {result && (
                    <div className="grid gap-2 pt-5 md:grid-cols-[84px_1fr] md:gap-5">
                      <p className="text-xs font-medium text-accent md:pt-1">
                        결과
                      </p>
                      <div className="flex min-w-0 flex-col gap-2.5">
                        {/* 좁은 화면에서는 표만 가로로 스크롤된다 — 페이지는 넘치지 않는다 */}
                        <div className="max-w-full overflow-x-auto">
                          <table className="w-full min-w-[340px] text-sm">
                            <thead>
                              <tr className="border-b border-ink/10 text-ink-subtle">
                                {result.head.map((h, c) => (
                                  <th
                                    key={h}
                                    scope="col"
                                    className={`py-2 font-medium ${c === 0 ? "pr-4 text-left" : "px-3 text-right"}`}
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {result.rows.map(([name, ...vals]) => (
                                <tr key={name} className="border-b border-ink/[0.06]">
                                  <th scope="row" className="py-2.5 pr-4 text-left font-normal text-ink-muted">
                                    {name}
                                  </th>
                                  {vals.map((v, c) => (
                                    <td
                                      key={c}
                                      className="px-3 py-2.5 text-right font-mono tabular-nums"
                                    >
                                      {v}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <p className="max-w-[62ch] text-xs leading-[1.7] text-ink-subtle text-pretty">
                          {result.note}
                        </p>
                      </div>
                    </div>
                  )}

                  {code && (
                    <pre className="max-w-full overflow-x-auto rounded-shot bg-ink/[0.045] p-5 font-mono text-xs leading-[1.7] text-ink">
                      {code}
                    </pre>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
