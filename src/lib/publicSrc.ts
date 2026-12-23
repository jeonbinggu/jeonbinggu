import { existsSync } from "node:fs";
import path from "node:path";

// public/ 에 파일이 있으면 경로를, 아직 넣지 않았으면 undefined 를 돌려준다.
// 호출부는 undefined 일 때 라벨만 있는 자리표시자를 그린다 — 이미지가 없어도 빌드가 깨지지 않는다.
// 페이지가 정적 생성이라 빌드 시점에 한 번만 확인한다
export function publicSrc(src: string | undefined) {
  if (!src) return undefined;
  return existsSync(path.join(process.cwd(), "public", src)) ? src : undefined;
}
