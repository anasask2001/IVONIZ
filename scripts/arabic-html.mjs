/* Runs after `next build` (npm "postbuild"). The site has one root layout with
   <html lang="en">, so the exported Arabic pages get lang="ar" dir="rtl" here.
   Usage: node scripts/arabic-html.mjs [outputFolder]   (default: out) */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] || "out";
const files = [join(out, "ar.html")];
(function walk(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
})(join(out, "ar"));

for (const f of files) {
  const html = readFileSync(f, "utf8");
  const next = html.replace('<html lang="en"', '<html lang="ar" dir="rtl"');
  if (next === html && !html.includes('<html lang="ar" dir="rtl"')) throw new Error(`No <html lang="en"> in ${f}`);
  writeFileSync(f, next);
}
console.log(`Arabic pages: lang and dir set in ${files.length} files`);
