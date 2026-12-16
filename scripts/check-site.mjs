#!/usr/bin/env node
// Crawls the site and fails on broken links, leftover template text, images
// without alt text, and old Wix URLs that don't redirect.
//
//   node scripts/check-site.mjs [baseUrl]     (default http://localhost:3000)
//   CHECK_EXTERNAL=1 node scripts/check-site.mjs https://<preview>.vercel.app

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const CHECK_EXTERNAL = process.env.CHECK_EXTERNAL === "1";

const BANNED = [/mysite\.com/i, /123-456-7890/, /\bMy Site\b/, /goes here/i, /lorem ipsum/i, /\[enter /i, /wix\.com/i, /\bhelp/i];
const OLD_SLUGS = [
  "/about-us", "/our-founder", "/meet-our-board", "/partners", "/programs", "/mentor-membership-program",
  "/supper-girls-in-stem-mentorship", "/internships", "/superlady-network", "/impact", "/success-stories",
  "/become-a-sponsor", "/gallery", "/blog", "/events-1", "/contact-4", "/donations", "/monthly-giving",
  "/accessibility-statement", "/english-privacy-policy", "/english-terms-conditions", "/post/sgsfturns9",
];

const problems = [];
const warn = [];
const seen = new Set();
const external = new Set();
const queue = ["/"];

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(BASE + path, { redirect: "manual" });
  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get("location");
    if (loc) queue.push(new URL(loc, BASE + path).pathname);
    continue;
  }
  if (res.status !== 200) {
    problems.push(`${path} → HTTP ${res.status}`);
    continue;
  }
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) continue;
  const html = strip(await res.text());

  for (const re of BANNED) if (re.test(html)) problems.push(`${path} contains banned text ${re}`);

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const alt = m[0].match(/\balt="([^"]*)"/i);
    const hidden = /aria-hidden="true"/i.test(m[0]);
    if (!alt && !hidden) problems.push(`${path} has an <img> with no alt attribute: ${m[0].slice(0, 120)}`);
    else if (alt && /\.(jpe?g|png|webp|avif)$/i.test(alt[1])) problems.push(`${path} has a filename as alt text: "${alt[1]}"`);
  }

  for (const m of html.matchAll(/<a\b[^>]*?href="([^"]*)"/gi)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (href === "" || href === "#") problems.push(`${path} has an empty or "#" link`);
    else if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    else if (href.startsWith("#")) continue;
    else if (/^https?:/i.test(href)) {
      if (href.startsWith(BASE)) queue.push(new URL(href).pathname);
      else external.add(href);
    } else if (href.startsWith("/")) {
      queue.push(href.split("#")[0].split("?")[0] || "/");
    }
  }
}

for (const slug of OLD_SLUGS) {
  const res = await fetch(BASE + slug, { redirect: "manual" });
  if (slug === "/programs" || slug === "/impact") {
    if (res.status !== 200) problems.push(`${slug} should be a live page, got ${res.status}`);
    continue;
  }
  if (![301, 308].includes(res.status)) problems.push(`old Wix URL ${slug} → ${res.status} (expected a permanent redirect)`);
  else {
    const target = new URL(res.headers.get("location"), BASE).pathname;
    const final = await fetch(BASE + target);
    if (final.status !== 200) problems.push(`old Wix URL ${slug} redirects to ${target}, which returns ${final.status}`);
  }
}

if (CHECK_EXTERNAL) {
  for (const href of external) {
    try {
      const res = await fetch(href, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (link check)" } });
      if (res.status >= 400) (res.status === 403 || res.status === 429 || res.status === 999 ? warn : problems).push(`external ${href} → HTTP ${res.status}`);
    } catch (e) {
      problems.push(`external ${href} → ${e.message}`);
    }
  }
}

console.log(`Crawled ${seen.size} internal URLs, found ${external.size} external links${CHECK_EXTERNAL ? " (checked)" : " (not checked; set CHECK_EXTERNAL=1)"}.`);
for (const w of warn) console.log(`WARN  ${w}`);
if (problems.length) {
  for (const p of [...new Set(problems)]) console.log(`FAIL  ${p}`);
  process.exit(1);
}
console.log("OK: no problems found.");
