import { contacts } from "@/data/profile";

// CONTACT 섹션을 푸터에 합쳤다. 헤더의 #contact 와 스크롤 스파이가 이 푸터를 가리킨다.
// 링크(이메일·이력서·GitHub·LinkedIn)는 여기 한 번만 나온다.
// 구분선은 hairline 이 푸터 배경에 묻혀서 ink 알파로 잡는다 (양 테마 모두 보임)
export default function Footer() {
  return (
    <footer id="contact" className="bg-surface-footer text-ink">
      <div className="mx-auto flex max-w-page flex-col gap-[22px] px-6 py-[90px] md:px-gutter">
        <p className="font-mono text-xs tracking-[0.1em] text-accent">CONTACT</p>

        <h2 className="max-w-[18ch] text-title leading-[1.2] font-light tracking-display">
          함께 만들 제품이 있다면.
        </h2>

        <ul className="mt-2 flex flex-col">
          {contacts.map(({ label, text, href, download }) => (
            <li
              key={label}
              className="grid gap-1 border-t border-ink/10 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <span className="text-sm text-ink-muted">{label}</span>
              <a
                href={href}
                {...(download ? { download } : {})}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className="w-fit break-all text-base text-accent transition-opacity hover:opacity-70"
              >
                {text}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 border-t border-ink/10 pt-[22px] text-xs text-ink-muted">
          © {new Date().getFullYear()} 전병국 · Seoul, KR
        </p>
      </div>
    </footer>
  );
}
