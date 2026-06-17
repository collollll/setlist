import { execSync } from "node:child_process";

const PORT_MIN = 3000;
const PORT_MAX = 3007;

export function killPorts(min = PORT_MIN, max = PORT_MAX) {
  if (process.platform !== "win32") return;

  for (let port = min; port <= max; port += 1) {
    try {
      const output = execSync(`netstat -ano | findstr :${port}`, { encoding: "utf8" });
      const pids = new Set(
        output
          .split("\n")
          .map((line) => line.trim().split(/\s+/).pop())
          .filter((pid) => pid && /^\d+$/.test(pid)),
      );
      for (const pid of pids) {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
        } catch {
          // already exited
        }
      }
    } catch {
      // no listener on this port
    }
  }
}

const isMain = process.argv[1]?.replace(/\\/g, "/").endsWith("kill-ports.mjs");
if (isMain) {
  killPorts();
  console.log(`포트 ${PORT_MIN}~${PORT_MAX} 정리 완료`);
}
