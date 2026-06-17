import { rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const cacheDir = join(process.cwd(), ".cache", "setlistfm");

if (existsSync(cacheDir)) {
  rmSync(cacheDir, { recursive: true, force: true });
  console.log(".cache/setlistfm removed");
} else {
  console.log(".cache/setlistfm already clean");
}

console.log("API 디스크 캐시가 삭제되었습니다. (npm run clean 은 이 폴더를 지우지 않습니다)");
