// Tell IndexNow (Bing, Yandex, Seznam, Naver) which pages changed in this deploy.
// Runs after the FTP upload. Sends only URLs whose sitemap <lastmod> is the
// date of the commit being deployed, so unchanged pages are not resubmitted.
import { readFileSync, readdirSync } from "node:fs";
import { execSync } from "node:child_process";

const HOST = "ivoniz.com";
const keyFile = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) {
  console.log("IndexNow: no key file in public/, skipping.");
  process.exit(0);
}
const key = keyFile.replace(".txt", "");

// Sitemap dates are UTC, so compare with the commit time in UTC.
const commitDate = new Date(Number(execSync("git log -1 --format=%ct").toString().trim()) * 1000)
  .toISOString()
  .slice(0, 10);
const xml = readFileSync("out/sitemap.xml", "utf8");
const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map((m) => ({
    loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1],
    lastmod: ((m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || "").slice(0, 10),
  }))
  .filter((u) => u.loc && u.lastmod >= commitDate)
  .map((u) => u.loc);

if (!urls.length) {
  console.log(`IndexNow: no pages changed on ${commitDate}, nothing to send.`);
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls.slice(0, 10000),
  }),
});
console.log(`IndexNow: sent ${urls.length} URL(s), status ${res.status}`);
