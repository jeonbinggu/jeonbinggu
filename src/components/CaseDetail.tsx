import Image from "next/image";
import Link from "next/link";
import Footer from "./Footer";
import Header from "./Header";
import ScrollReveal from "./ScrollReveal";
import { LabelRow } from "./SectionHead";
import Troubles, { type Trouble } from "./Troubles";
import { publicSrc } from "@/lib/publicSrc";

// 상세 페이지 세 곳(Finders · NOMOS · 오메추)이 데이터만 바꿔 쓰는 본문
export type CaseProject = {
  title: string;
  lead: string;
  stack: string[];
  links: { label: string; href: string }[];
  facts: { label: string; value: string }[];
  shots: { label: string; src?: string }[];
  // 데스크톱 화면은 가로형(21:10, 받은 캡처가 약 2.1:1) — 첫 장 전체 폭, 나머지 두 장 나란히. 기본은 세로형(9:16) 3열
  wideShots?: boolean;
  overview: string;
  scope: { no: string; title: string; desc: string }[];
  takeaways: { no: string; body: string }[];
};

export default function CaseDetail({
  project,
  troubles,
  next,
}: {
  project: CaseProject;
  troubles: Trouble[];
  // 마지막 프로젝트는 넘기지 않는다 — NEXT 가 렌더되지 않는다
  next?: { href: string; title: string };
}) {
  const { title, lead, stack, links, facts, shots, wideShots, overview, scope, takeaways } =
    project;

  return (
    <>
      <Header home />
      {/* flex 컨테이너면 안 된다 — mx-auto 섹션이 flex 아이템이 되면 stretch 가 꺼져 폭이 내용을 따라간다 */}
      <main className="flex-1">
        <section
          id="top"
          className="mx-auto flex max-w-page flex-col gap-[22px] px-6 pt-11 pb-[60px] md:px-gutter"
        >
          <nav className="flex items-center gap-2.5 font-mono text-xs tracking-[0.06em] text-ink-subtle">
            <Link href="/#projects" className="text-accent hover:opacity-70">
              PROJECTS
            </Link>
            <span>/</span>
            <span>
              {title.toUpperCase()}
            </span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-[640px] flex-col gap-[18px]">
              <h1 className="text-display leading-[1.08] font-light tracking-display">
                {title}
              </h1>
              <p className="text-lead leading-[1.6] font-light tracking-[-0.01em] text-ink-muted text-pretty">
                {lead}
              </p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {stack.map((s) => (
                  <li
                    key={s}
                    className="hairline-pill rounded-full px-3.5 py-[7px] text-xs text-ink-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* links 가 비어 있으면 통째로 렌더되지 않는다 */}
            {links.length > 0 && (
              <div className="flex shrink-0 flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hairline-pill rounded-full px-[22px] py-3 text-center text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>

          <dl className="mt-[18px] grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {facts.map(({ label, value }) => (
              <div
                key={label}
                className="glass flex flex-col gap-2 rounded-card px-6 py-[22px]"
              >
                <dt className="font-mono text-xs tracking-[0.08em] text-accent">
                  {label}
                </dt>
                <dd className="text-lg leading-[1.35] font-light tracking-heading">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 스크린샷 3컷. src 가 없는 프로젝트는 라벨만 있는 자리표시자로 남는다 */}
        <section
          className={`mx-auto grid max-w-page gap-3.5 px-6 pb-section md:px-gutter ${
            wideShots ? "grid-cols-2" : "grid-cols-3"
          }`}
        >
          {shots.map(({ label, src: rawSrc }, i) => {
            // 파일이 아직 없으면 자리표시자로 남는다
            const src = publicSrc(rawSrc);
            const wide = wideShots && i === 0;
            return (
              <div
                key={label}
                className={`shot relative flex items-end overflow-hidden rounded-case border p-3.5 ${
                  wideShots ? "aspect-[21/10]" : "aspect-[9/16]"
                } ${wide ? "col-span-2" : ""}`}
              >
                {src && (
                  <Image
                    src={src}
                    alt={`${title} ${label}`}
                    fill
                    sizes={
                      wide
                        ? "(min-width: 1180px) 1068px, 100vw"
                        : wideShots
                          ? "(min-width: 768px) 50vw, 45vw"
                          : "(min-width: 768px) 33vw, 30vw"
                    }
                    className="object-cover object-top"
                  />
                )}
                {/* 이미지 위에 얹히면 대비가 죽는다 — src 가 있을 때만 스크림을 깐다 */}
                <span
                  className={`relative font-mono text-xs ${
                    src
                      ? "rounded-full bg-black/45 px-2.5 py-1 text-white backdrop-blur-sm"
                      : "text-ink-subtle"
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </section>

        <section className="mx-auto max-w-page px-6 pb-section md:px-gutter">
          <ScrollReveal>
            <LabelRow label="OVERVIEW">
              <div className="flex flex-col gap-[34px]">
                <p className="max-w-[60ch] text-xl leading-[1.72] font-light tracking-[-0.01em] text-pretty">
                  {overview}
                </p>

                <div className="flex flex-col gap-4">
                  <p className="font-mono text-xs tracking-[0.08em] text-ink-subtle">
                    MY SCOPE
                  </p>
                  <ul className="grid gap-x-8 gap-y-6 md:grid-cols-2">
                    {scope.map(({ no: n, title: t, desc }) => (
                      <li
                        key={n}
                        className="flex flex-col gap-2.5 border-t border-accent/30 pt-4"
                      >
                        <span className="font-mono text-xs text-accent">
                          {n}
                        </span>
                        <h3 className="text-lg font-medium tracking-[-0.01em]">
                          {t}
                        </h3>
                        <p className="text-sm leading-[1.7] text-ink-muted text-pretty">
                          {desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </LabelRow>
          </ScrollReveal>
        </section>

        <section className="mx-auto max-w-page px-6 pb-section md:px-gutter">
          <Troubles items={troubles} />
        </section>

        {/* 다른 섹션과 같은 배경 — 따로 깔던 wash 를 뺐다. 항목이 없으면 섹션째 렌더하지 않는다 */}
        {takeaways.length > 0 && (
          <section className="mx-auto max-w-page px-6 pb-section md:px-gutter">
            <ScrollReveal>
              <LabelRow label="TAKEAWAYS">
                <ul className="flex flex-col gap-[18px]">
                  {takeaways.map(({ no: n, body }) => (
                    <li
                      key={n}
                      className="grid gap-3 border-b border-accent/30 pb-[18px] md:grid-cols-[28px_1fr] md:gap-[18px]"
                    >
                      <span className="font-mono text-sm text-accent">
                        {n}
                      </span>
                      <p className="max-w-[58ch] text-lg leading-[1.68] font-light tracking-[-0.01em] text-pretty">
                        {body}
                      </p>
                    </li>
                  ))}
                </ul>
              </LabelRow>
            </ScrollReveal>
          </section>
        )}

        {/* 좌우가 같은 형태 — 라벨 위, 큰 글씨 아래 */}
        <section className="mx-auto flex max-w-page flex-wrap items-end justify-between gap-6 px-6 py-10 md:px-gutter">
          <Link
            href="/#projects"
            className="flex flex-col items-start gap-1.5 transition-opacity hover:opacity-70"
          >
            <span className="font-mono text-xs tracking-[0.08em] text-ink-subtle">
              PREVIOUS
            </span>
            <span className="text-2xl font-light tracking-display">
              ← 전체 프로젝트
            </span>
          </Link>

          {next && (
            <Link
              href={next.href}
              className="flex flex-col items-end gap-1.5 transition-opacity hover:opacity-70"
            >
              <span className="font-mono text-xs tracking-[0.08em] text-ink-subtle">
                NEXT
              </span>
              <span className="text-2xl font-light tracking-display">
                {next.title} →
              </span>
            </Link>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
