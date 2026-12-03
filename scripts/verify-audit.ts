/**
 * Checks the hash chain of v6 audit logs: every entry must follow the one before it and still
 * hash to what was written. Reports every broken file and exits 1 if there is one.
 *
 *   npm run audit:verify                       # every file in logs/audit/
 *   npm run audit:verify -- logs/audit/S16-huy-don_1.jsonl
 */
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { auditRoot, verifyAuditFile } from "../agents/v6/audit";

const dir = auditRoot();
const args = process.argv.slice(2);
const files = args.length ? args : existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".jsonl")).map((f) => join(dir, f)) : [];
let broken = 0;
for (const file of files) {
  const result = verifyAuditFile(file);
  if (result.ok) continue;
  broken += 1;
  console.log(`BROKEN ${file}: line ${result.brokenAt?.line}, ${result.brokenAt?.problem}`);
}
console.log(`${files.length - broken}/${files.length} audit logs intact`);
process.exit(broken ? 1 : 0);
