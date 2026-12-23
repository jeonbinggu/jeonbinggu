import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionHead from "./SectionHead";
import { cases } from "@/data/profile";
import { commitLabel, getGithubData } from "@/lib/github";

export default async function Work() {
  const gh = await getGithubData();

  return (
    <section
      id="work"
      className="mx-auto max-w-page px-6 pb-section md:px-gutter"
    >
      <ScrollReveal>
        <SectionHead>SELECTED WORK</SectionHead>
      </ScrollReveal>

      <div className="mt-6 flex flex-col gap-4">
        {cases.map(({ kicker, title, desc, result, shotSrc, metric, href }) => (
          // 반투명 표면이라 페이드 중엔 색이 옅게 보인다. 여기는 이동만
          <ScrollReveal key={title} fade={false}>
            <article className="glass grid items-center gap-9 rounded-case p-7 md:grid-cols-[1fr_1.15fr]">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs text-accent">{kicker}</p>
                <h3 className="text-2xl font-normal tracking-[-0.025em] md:text-3xl">
                  {title}
                </h3>
                <p className="text-base leading-[1.7] text-ink-muted text-pretty">
                  {desc}
                </p>
                {/* 커밋 수·결과에 한글이 섞여 모노 대신 sans */}
                <p className="text-sm text-accent">
                  {commitLabel(gh[metric])} · {result}
                </p>
                {/* 내부 경로는 Link 여야 프리페치되고 전체 새로고침 없이 넘어간다 */}
                <Link
                  href={href}
                  className="mt-1 w-fit rounded-full border border-transparent bg-ink px-[18px] py-2.5 text-sm text-surface transition-colors hover:bg-accent dark:border-[var(--pill-border)] dark:bg-white/10 dark:text-ink dark:hover:bg-white/20"
                >
                  상세 보기 →
                </Link>
              </div>

              {/* 랜딩 캡처를 카드에 채운다 — 비율이 남으면 상단 기준으로 잘린다 */}
              {/* 카드 안의 카드가 되지 않도록 glass 없이 테두리만 */}
              <div className="shot relative aspect-[16/10] overflow-hidden rounded-shot border">
                <Image
                  src={shotSrc}
                  alt={`${title} 랜딩 화면`}
                  fill
                  sizes="(min-width: 768px) 55vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
