import fs from "node:fs";
import path from "node:path";
import { killPorts } from "./kill-ports.mjs";
import {
  copyNextFromProd,
  getProjectRoot,
  hasValidBuild,
  projectNeedsRemoteBuild,
  run,
  runNextBuild,
  syncProjectToProd,
} from "./ntfs-prod.mjs";

const projectRoot = getProjectRoot();
const PORT = process.env.PORT ?? "3000";

killPorts();
console.log(`[start] 포트 3000~3007 정리 완료`);

if (!hasValidBuild(projectRoot)) {
  console.log("[start] .next 없음 → 빌드 실행");
  if (projectNeedsRemoteBuild(projectRoot)) {
    syncProjectToProd(projectRoot);
    runNextBuild("C:\\setlist-search-prod");
    copyNextFromProd(projectRoot);
  } else {
    runNextBuild(projectRoot);
  }
}

const staticDir = path.join(projectRoot, ".next", "static");
if (!fs.existsSync(staticDir)) {
  console.error("[start] .next/static 없음 — CSS가 적용되지 않습니다. npm run build 를 먼저 실행하세요.");
  process.exit(1);
}

console.log(`[start] http://localhost:${PORT} (production)`);
run(`npx next start -p ${PORT}`, projectRoot);
