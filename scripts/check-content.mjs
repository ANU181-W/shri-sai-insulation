// Lists business details in src/lib/site.ts that still need the client's confirmation.
// Usage: npm run check:content           (warns)
//        npm run check:content -- --strict  (fails, e.g. in CI before launch)
import { readFileSync } from "node:fs";

const file = new URL("../src/lib/site.ts", import.meta.url);
const lines = readFileSync(file, "utf8").split("\n");

const issues = [];
lines.forEach((line, i) => {
  if (/TODO/.test(line) || /0000/.test(line)) issues.push(`  site.ts:${i + 1}  ${line.trim()}`);
});

if (issues.length === 0) {
  console.log("✓ No placeholders left in src/lib/site.ts");
  process.exit(0);
}

console.warn(`⚠ ${issues.length} business detail(s) still need confirming before launch:\n${issues.join("\n")}`);
if (process.argv.includes("--strict")) process.exit(1);
