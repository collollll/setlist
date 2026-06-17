import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PROD_ROOT = "C:\\setlist-search-prod";

export function getProjectRoot() {
  return path.resolve(__dirname, "..");
}

export function getDriveLetter(dirPath) {
  const resolved = path.resolve(dirPath);
  const match = /^([A-Za-z]):/.exec(resolved);
  return match ? match[1].toUpperCase() : null;
}

export function isNtfsDrive(letter) {
  if (!letter || process.platform !== "win32") return true;
  try {
    const output = execSync(`fsutil fsinfo volumeinfo ${letter}:`, { encoding: "utf8" });
    return /NTFS/i.test(output);
  } catch {
    return true;
  }
}

export function projectNeedsRemoteBuild(projectRoot = getProjectRoot()) {
  const letter = getDriveLetter(projectRoot);
  if (!letter) return false;
  return !isNtfsDrive(letter);
}

export function run(command, cwd) {
  const result = execSync(command, { cwd, shell: true, stdio: "inherit" });
  return result;
}

/** robocopy는 0~7이면 성공(파일 복사됨). 8 이상만 실패 */
export function runRobocopy(command, cwd) {
  try {
    execSync(command, { cwd, shell: true, stdio: "inherit" });
  } catch (error) {
    const code = error?.status;
    if (typeof code === "number" && code >= 0 && code <= 7) return;
    throw error;
  }
}

export function syncProjectToProd(projectRoot = getProjectRoot(), prodRoot = PROD_ROOT) {
  fs.mkdirSync(prodRoot, { recursive: true });
  runRobocopy(
    `robocopy "${projectRoot}" "${prodRoot}" /MIR /XD node_modules .next .cache /NFL /NDL /NJH /NJS /nc /ns /np`,
    projectRoot,
  );
  const envPath = path.join(projectRoot, ".env");
  if (fs.existsSync(envPath)) {
    fs.copyFileSync(envPath, path.join(prodRoot, ".env"));
  }
  if (!fs.existsSync(path.join(prodRoot, "node_modules"))) {
    run("npm ci", prodRoot);
  }
}

export function copyNextFromProd(projectRoot = getProjectRoot(), prodRoot = PROD_ROOT) {
  const source = path.join(prodRoot, ".next");
  const target = path.join(projectRoot, ".next");
  if (!fs.existsSync(path.join(source, "BUILD_ID"))) {
    throw new Error(`[build] C: 빌드 산출물 없음: ${source}`);
  }
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
  runRobocopy(`robocopy "${source}" "${target}" /E /NFL /NDL /NJH /NJS /nc /ns /np`, projectRoot);
  if (!fs.existsSync(path.join(target, "BUILD_ID"))) {
    throw new Error(`[build] .next 복사 실패: ${target}`);
  }
}

export function hasValidBuild(projectRoot = getProjectRoot()) {
  return fs.existsSync(path.join(projectRoot, ".next", "BUILD_ID"));
}

export function runNextBuild(cwd) {
  run("npx next build", cwd);
}
