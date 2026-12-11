// Regenerates the static site from the Claude Design source files.
//
//   node tools/build-from-design.mjs <design-dir>
//
// <design-dir> holds Main.dc.html, Doctrine.dc.html and Embers.dc.html as
// exported from the design. Output is written to site/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = process.argv[2];
if (!src) {
  console.error("usage: node tools/build-from-design.mjs <design-dir>");
  process.exit(1);
}
const out = join(root, "site");
mkdirSync(join(out, "assets"), { recursive: true });

const between = (s, a, b) => {
  const i = s.indexOf(a);
  const j = s.indexOf(b, i + a.length);
  if (i < 0 || j < 0) throw new Error("marker not found: " + a + " … " + b);
  return s.slice(i + a.length, j);
};

const LINKS = [
  [/href="Main\.dc\.html"/g, 'href="./"'],
  [/href="Doctrine\.dc\.html"/g, 'href="doctrine.html"'],
  [/href="Embers\.dc\.html"/g, 'href="embers.html"'],
];
const relink = (s) => LINKS.reduce((acc, [re, to]) => acc.replace(re, to), s);

function parts(file) {
  const raw = readFileSync(join(src, file), "utf8");
  return {
    title: between(raw, "<title>", "</title>"),
    head: between(raw, "<helmet>", "</helmet>").trim(),
    body: relink(between(raw, "</helmet>", "</x-dc>").trim()),
    script: raw.includes("data-dc-script")
      ? raw.slice(raw.indexOf(">", raw.indexOf("data-dc-script")) + 1, raw.lastIndexOf("</script>")).trim()
      : "",
  };
}

const shell = ({ title, head, body, scripts }) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="The Order of the Iron Flame: the Doctrine, the Book of Embers and the Flamekeeper's Ledger.">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${head}
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
${body}
<script>try{if(localStorage.getItem("iron-flame-ground")==="Bright vellum")document.querySelectorAll(".root").forEach(function(r){r.classList.add("g-vellum")})}catch(e){}</script>
${scripts}
</body>
</html>
`;

// Static pages: the only binding is {{groundCls}}, applied by site.js.
for (const [file, outName] of [["Doctrine.dc.html", "doctrine.html"], ["Embers.dc.html", "embers.html"]]) {
  const p = parts(file);
  const body = p.body.replace(/\s*\{\{groundCls\}\}/g, "");
  if (body.includes("{{")) throw new Error(file + " has bindings beyond groundCls");
  // The Doctrine is bound as a turnable book (assets/book.js); its folio stays as the no-JS and print fallback.
  const isBook = outName === "doctrine.html";
  const head = isBook ? p.head + '\n<link rel="stylesheet" href="assets/book.css">' : p.head;
  const scripts = '<script type="module" src="assets/site.js"></script>' + (isBook ? '\n<script type="module" src="assets/book.js"></script>' : "");
  writeFileSync(join(out, outName), shell({ ...p, head, body, scripts }));
}

// The Ledger: the template is kept as HTML inside <template> and rendered by
// assets/ledger.js, which runs the design's own component logic.
const m = parts("Main.dc.html");
writeFileSync(
  join(out, "index.html"),
  shell({
    ...m,
    body: `<template id="ledger-template">\n${m.body}\n</template>\n<div id="app"></div>\n<noscript><p style="color:#E8DCC4;font-family:Georgia,serif;text-align:center;padding:40px">The Flamekeeper's Ledger needs JavaScript. <a href="doctrine.html">Read the Doctrine</a>.</p></noscript>`,
    scripts: '<script type="module" src="assets/ledger.js"></script>',
  }),
);
writeFileSync(
  join(out, "assets", "ledger-component.js"),
  `// Generated from the design's Main.dc.html component logic. Do not edit by hand.\nimport { DCLogic } from "./dc.js";\n\nexport ${m.script}\n`,
);
console.log("wrote site/index.html, site/doctrine.html, site/embers.html, site/assets/ledger-component.js");
