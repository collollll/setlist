import {
  copyNextFromProd,
  getProjectRoot,
  projectNeedsRemoteBuild,
  runNextBuild,
  syncProjectToProd,
} from "./ntfs-prod.mjs";

const projectRoot = getProjectRoot();

if (projectNeedsRemoteBuild(projectRoot)) {
  const letter = projectRoot.slice(0, 1).toUpperCase();
  console.log(`[build] ${letter}: 드라이브는 NTFS가 아니라 C:\\setlist-search-prod 에서 빌드합니다.`);
  syncProjectToProd(projectRoot);
  runNextBuild("C:\\setlist-search-prod");
  copyNextFromProd(projectRoot);
  console.log(`[build] .next 를 프로젝트 폴더로 복사 완료 → npm run start 가능`);
} else {
  runNextBuild(projectRoot);
}
