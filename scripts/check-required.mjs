import { readFile } from "node:fs/promises";

const source = await readFile("src/config/site.ts", "utf8");
const unresolved = [...source.matchAll(/^\s{2,}([a-zA-Z][\w]*): REQUIRED(?:\s+as\s+VerificationState)?[,]?$/gm)].map((match) => match[1]);

if (unresolved.length) {
  console.error(`Unresolved REQUIRED configuration (${unresolved.length}):`);
  for (const key of unresolved) console.error(`- ${key}`);
  process.exitCode = 1;
} else {
  console.log("All REQUIRED site configuration values are resolved.");
}
