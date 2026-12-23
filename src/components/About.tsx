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
              <h2 className="text-base leading-[1.8] font-normal text-ink-muted break-keep text-pretty">
                {about.heading}
              </h2>
              {about.body.map((p) => (
                <p
                  key={p}
                  className="text-base leading-[1.8] text-ink-muted break-keep text-pretty"
                >
                  {p}
                </p>
              ))}
            </div>
          </LabelRow>
        </ScrollReveal>
      </section>
    </>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-page px-6 pb-section md:px-gutter"
    >
      <ScrollReveal className="flex flex-col gap-7">
        <SectionHead>SKILLS</SectionHead>

        <dl className="flex flex-col gap-5">
          {skills.map(({ group, items }) => (
            <div
              key={group}
              className="grid items-center gap-3 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <dt className="text-base font-medium">{group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="hairline-pill rounded-full px-3.5 py-1.5 text-sm text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </ScrollReveal>
    </section>
  );
}
