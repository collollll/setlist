import { rmSync, existsSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";

const nextDir = join(process.cwd(), ".next");

if (process.platform === "win32") {
  for (let port = 3000; port <= 3007; port += 1) {
    try {
      const output = execSync(`netstat -ano | findstr :${port}`, { encoding: "utf8" });
      const pids = new Set(
        output
          .split("\n")
          .map((line) => line.trim().split(/\s+/).pop())
          .filter((pid) => pid && /^\d+$/.test(pid)),
      );
      for (const pid of pids) {
        execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
      }
    } catch {
      // no process on this port
    }
  }
}

if (existsSync(nextDir)) {
  rmSync(nextDir, { recursive: true, force: true });
  console.log(".next cache removed");
} else {
  console.log(".next cache already clean");
}

console.log("");
console.log("========================================");
console.log("  http://localhost:3000  (이 주소만 사용)");
console.log("========================================");
console.log("");

execSync("next dev -p 3000", { stdio: "inherit" });
