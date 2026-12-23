/** After `vite build`: writes real HTML for every public subject page, plus sitemap.xml. */
import { mkdirSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE = "https://btechverse.online";
const subjects = JSON.parse(readFileSync("src/data/public-subjects.json", "utf8"));
const template = readFileSync("dist/index.html", "utf8");
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function write(path, title, description, body) {
  const url = SITE + path;
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/\s*<meta\s+name="description"[^>]*>/, "")
    .replace(/\s*<meta\s+property="og:(title|description|url)"[^>]*>/g, "")
    .replace(/\s*<link\s+rel="canonical"[^>]*>/, "")
    .replace(
      "</head>",
      () =>
        `<meta name="description" content="${esc(description)}" />\n<meta property="og:title" content="${esc(title)}" />\n<meta property="og:description" content="${esc(description)}" />\n<meta property="og:url" content="${url}" />\n<link rel="canonical" href="${url}" />\n</head>`,
    )
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const file = join("dist", path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const list = (heading, titles) =>
  titles.length ? `<h2>${heading}</h2><ul>${titles.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

const urls = ["/"];
if (subjects.length) {
  for (const s of subjects) {
    const path = `/notes/${s.branchSlug}/${s.slug}`;
    urls.push(path);
    write(
      path,
      `${s.subject} notes and PYQs (${s.branch}) | Btechverse`,
      `${s.subject} for ${s.branchName}: ${s.notes.length} notes, ${s.papers.length} previous year papers. Free for B.Tech students.`,
      `<main><h1>${esc(s.subject)} notes and PYQs</h1><p>${esc(s.branchName)}</p>${list("Notes", s.notes)}${list("Previous year papers", s.papers)}${list("Presentations", s.ppts)}<p><a href="/notes">All subjects</a></p></main>`,
    );
  }
  urls.push("/notes");
  write(
    "/notes",
    "B.Tech notes and PYQs by subject | Btechverse",
    "Browse free B.Tech notes and previous year papers by branch and subject.",
    `<main><h1>Notes and PYQs by subject</h1><ul>${subjects.map((s) => `<li><a href="/notes/${s.branchSlug}/${s.slug}">${esc(s.subject)} (${esc(s.branch)})</a></li>`).join("")}</ul></main>`,
  );
}

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
appendFileSync("dist/robots.txt", `\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Prerendered ${subjects.length} subject pages.`);
