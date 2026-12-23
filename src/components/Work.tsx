import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionHead from "./SectionHead";
import { cases } from "@/data/profile";
import { publicSrc } from "@/lib/publicSrc";

export default function Work() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-page px-6 pb-section md:px-gutter"
    >
      <ScrollReveal>
        <SectionHead>PROJECTS</SectionHead>
      </ScrollReveal>

      <div className="mt-6 flex flex-col gap-4">
        {cases.map(({ kicker, title, desc, shotSrc, href }) => (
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
                {/* 내부 경로는 Link 여야 프리페치되고 전체 새로고침 없이 넘어간다 */}
                <Link
                  href={href}
                  className="mt-1 w-fit hairline-pill rounded-full px-[22px] py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  상세 보기 →
                </Link>
              </div>

              {/* 랜딩 캡처를 카드에 채운다 — 비율이 남으면 상단 기준으로 잘린다 */}
              {/* 카드 안의 카드가 되지 않도록 glass 없이 테두리만 */}
              {/* 이미지를 아직 넣지 않았으면 라벨만 있는 자리표시자 */}
              <div className="shot relative flex aspect-[16/10] items-end overflow-hidden rounded-shot border p-3.5">
                {publicSrc(shotSrc) ? (
                  <Image
                    src={shotSrc}
                    alt={`${title} 랜딩 화면`}
                    fill
                    sizes="(min-width: 768px) 55vw, 90vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <span className="font-mono text-xs text-ink-subtle">
                    {title}
                  </span>
                )}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
