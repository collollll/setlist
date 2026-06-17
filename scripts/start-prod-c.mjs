import { killPorts } from "./kill-ports.mjs";
import { getProjectRoot, run, syncProjectToProd } from "./ntfs-prod.mjs";

const projectRoot = getProjectRoot();

killPorts();
console.log("[start:prod:c] C:\\setlist-search-prod 에서 빌드 후 실행 (레거시 별칭)");
syncProjectToProd(projectRoot);
run("npm run build", "C:\\setlist-search-prod");
run("npm run start", "C:\\setlist-search-prod");
