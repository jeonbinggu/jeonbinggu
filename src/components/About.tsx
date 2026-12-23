import ScrollReveal from "./ScrollReveal";
import SectionHead, { LabelRow } from "./SectionHead";
import { about, skills } from "@/data/profile";

export default function About() {
  return (
    <>
      <section
        id="about"
        className="mx-auto max-w-page px-6 pb-section md:px-gutter"
      >
        <ScrollReveal>
          <LabelRow label="ABOUT">
            {/* 문구는 src/data/profile.ts 의 about 에서 바꾼다 */}
            <div className="flex max-w-[56ch] flex-col gap-5">
              <h2 className="text-lead leading-[1.45] font-light tracking-heading text-pretty">
                {about.heading}
              </h2>
              {about.body.map((p) => (
                <p
                  key={p}
                  className="text-base leading-[1.8] text-ink-muted text-pretty"
                >
                  {p}
                </p>
              ))}
            </div>
          </LabelRow>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-page px-6 pb-section md:px-gutter">
        <ScrollReveal className="flex flex-col gap-7">
          <SectionHead kicker="EXPERTISE">기술</SectionHead>

          <dl className="flex flex-col gap-3">
            {skills.map(({ group, items }) => (
              <div
                key={group}
                className="grid gap-1 border-t border-accent/30 pt-3 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <dt className="text-base font-medium">{group}</dt>
                <dd className="text-base text-ink-muted">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </section>
    </>
  );
}
