import Image from "next/image"
import { resume } from "@/data/profile"

// 1440×900 에서 첫 프로젝트 윗부분이 보이도록 세로 여백과 사진을 줄였다
export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto grid max-w-page items-center gap-10 px-6 pt-16 pb-14 md:grid-cols-[1fr_auto] md:px-gutter">
        <div className="flex flex-col gap-[22px]">
          <p className="font-mono text-lg tracking-[0.1em] text-accent">
            FRONTEND DEVELOPER
          </p>

          <h1 className="max-w-[24ch] text-title leading-[1.3] font-light tracking-display break-keep text-balance">
            웹과 앱을 만들고, 출시한 뒤에도 고쳐 나가는 프론트엔드 개발자
            전병국입니다.
          </h1>

          <div className="mt-2 flex gap-2.5">
            <a
              href={resume.href}
              download={resume.filename}
              className="hairline-pill rounded-full px-[22px] py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              이력서 다운로드
            </a>
            <a
              href="#contact"
              className="hairline-pill rounded-full px-[22px] py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              연락하기 →
            </a>
          </div>
        </div>

        {/* 세로 사진을 원 안에 통째로 넣어 목까지 보이게 한다. 흰 여백은 사진 요소에 칠한다 —
            틀에 칠하면 원 가장자리에서 흰색이 비쳐 어두운 옷 둘레에 테두리처럼 남는다.
            사진 아래를 4px 넘치게 둬 반올림으로 생기는 맨 아래 흰 줄이 원 밖으로 잘리게 한다 */}
        <div className="relative aspect-square h-[180px] w-auto justify-self-center overflow-hidden rounded-full md:h-[220px]">
          <div className="absolute inset-x-0 top-0 -bottom-1">
            <Image
              src="/jeonbyeongguk.png"
              alt="프론트엔드 개발자 전병국 프로필 사진"
              fill
              preload
              sizes="180px"
              className="bg-white object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
