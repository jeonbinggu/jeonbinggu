import About, { Skills } from "@/components/About";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Header />
      {/* main 을 flex 컨테이너로 두면 mx-auto 를 가진 섹션이 flex 아이템이 되는데,
          교차축 margin 이 auto 면 stretch 가 꺼져 폭이 내용(fit-content)을 따라간다 */}
      <main className="flex-1">
        <Hero />
        {/* 소개 · 기술 — 기술은 프로젝트 뒤에 오도록 About 이 두 조각을 따로 내보낸다 */}
        <About />
        <Work />
        <Skills />
      </main>

      {/* 연락처는 푸터가 맡는다 (id="contact") */}
      <Footer />
    </>
  );
}
