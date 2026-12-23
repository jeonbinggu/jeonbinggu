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
        {cases.map(({ kicker, title, desc, result, shotSrc, metric, href }, i) => (
          // 반투명 표면이라 페이드 중엔 색이 옅게 보인다. 여기는 이동만
          <ScrollReveal key={title} fade={false}>
            <article className="glass flex flex-col gap-7 rounded-case p-7">
              {/* 이미지가 카드 폭 전체를 쓴다. 같은 링크가 아래에 있어 탭 순서에서는 뺀다 */}
              {/* 카드 안의 카드가 되지 않도록 glass 없이 테두리만 */}
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden
                className="shot relative block aspect-[16/9] overflow-hidden rounded-shot border"
              >
                <Image
                  src={shotSrc}
                  alt=""
                  fill
                  // 첫 프로젝트는 히어로 바로 아래라 첫 화면에 걸린다
                  preload={i === 0}
                  sizes="(min-width: 1180px) 1012px, 90vw"
                  className="object-cover object-top"
                />
              </Link>

              <div className="grid gap-4 md:grid-cols-[1fr_1.6fr] md:gap-9">
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-xs text-accent">{kicker}</p>
                  <h3 className="text-2xl font-normal tracking-[-0.025em] md:text-3xl">
                    {title}
                  </h3>
                </div>

                <div className="flex flex-col gap-3">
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
                    className="mt-1 w-fit rounded-full bg-ink px-[18px] py-2.5 text-sm text-surface transition-colors hover:bg-accent border border-transparent dark:border-[var(--pill-border)] dark:bg-white/10 dark:text-ink dark:hover:bg-white/20"
                  >
                    상세 보기 →
                  </Link>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
