import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const builtHtml = join(root, ".next/server/app/index.html");
const chunksDir = join(root, ".next/static/chunks");
const outFile = join(root, "dist/shahzada-taste-point.html");

if (!existsSync(builtHtml)) {
  console.error("Run `npm run build` first: .next/server/app/index.html is missing.");
  process.exit(1);
}

const mime = { ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

function dataUri(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const file = join(root, "public", clean.replace(/^\//, ""));
  if (!existsSync(file)) {
    console.warn(`Skipping missing asset ${urlPath}`);
    return null;
  }
  const ext = clean.slice(clean.lastIndexOf("."));
  const type = mime[ext] ?? "application/octet-stream";
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
}

function inlineAssets(text) {
  return text
    .replace(
      /(["'`])(\/(?:images|generated|icons|fonts)\/[^"'`()?#]+\.(?:webp|png|woff2))\1/g,
      (match, quote, urlPath) => {
        const uri = dataUri(urlPath);
        return uri ? `${quote}${uri}${quote}` : match;
      },
    )
    .replace(
      /(\\")(\/(?:images|generated|icons|fonts)\/[^"\\]+\.(?:webp|png|woff2))(\\")/g,
      (match, open, urlPath, close) => {
        const uri = dataUri(urlPath);
        return uri ? `${open}${uri}${close}` : match;
      },
    )
    .replace(
      /url\((\/(?:images|generated|icons|fonts)\/[^()?#]+\.(?:webp|png|woff2))\)/g,
      (match, urlPath) => {
        const uri = dataUri(urlPath);
        return uri ? `url(${uri})` : match;
      },
    );
}

// Inline scripts have no src attribute. Give each chunk a detached script
// element whose src answers both the runtime's asset-prefix check and its
// chunk-registry lookup against the original URL.
function chunkIdentity(src) {
  return `(()=>{const s=document.createElement("script");Object.defineProperty(s,"src",{value:new URL("${src}",location.href).href});Object.defineProperty(s,"getAttribute",{value:()=>"${src}"});return s})()`;
}

function inlineChunk(src, attrs = "") {
  const jsPath = join(root, ".next", src.replace(/^\/_next\//, ""));
  const identity = chunkIdentity(src);
  // Only rewrite the two expression sites: replacing the identifier globally
  // would also hit it inside Next's own error-message template literal.
  const js = inlineAssets(readFileSync(jsPath, "utf8"))
    .replaceAll(
      '"object"==typeof document?document.currentScript:void 0',
      `"object"==typeof document?${identity}:void 0`,
    )
    .replace(
      /let e=document\.currentScript;if\(!\(e instanceof HTMLScriptElement\)\)/g,
      `let e=${identity};if(!(e instanceof HTMLScriptElement))`,
    )
    .replace(/<\/script/gi, "<\\/script");
  const keep = attrs.replace(/\sasync=""/g, "").trim();
  return `<script${keep ? ` ${keep}` : ""}>${js}</script>`;
}

function inlineCss(href) {
  const cssPath = join(root, ".next", href.replace(/^\/_next\//, ""));
  const css = inlineAssets(readFileSync(cssPath, "utf8"));
  return `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`;
}

let html = readFileSync(builtHtml, "utf8");
const seenChunks = new Set();
const seenCss = new Set();

html = html.replace(/<link rel="stylesheet" href="([^"]+)"[^>]*\/>/g, (match, href) => {
  const name = href.slice(href.lastIndexOf("/") + 1);
  seenCss.add(name);
  return inlineCss(href);
});

// Async scripts run after the inline Flight payload pushes on the hosted page;
// inlined they must keep that order, so move every chunk and the `_R_`
// bootstrap to the end of <body>, after the Flight data.
const deferredScripts = [];

html = html.replace(
  /<script src="(\/_next\/static\/chunks\/[^"]+\.js)"([^>]*)><\/script>|<script id="_R_">[\s\S]*?<\/script>/g,
  (match, src, attrs) => {
    if (!src) {
      deferredScripts.push(match);
      return "";
    }
    seenChunks.add(src.slice(src.lastIndexOf("/") + 1));
    deferredScripts.push(inlineChunk(src, attrs));
    return "";
  },
);

// Route CSS that the app router adds on demand, and lazy chunks referenced only
// from the Flight payload, are not plain HTML tags; inline them too.
const chunkFiles = readdirSync(chunksDir);
for (const file of chunkFiles) {
  if (file.endsWith(".css") && !seenCss.has(file)) {
    seenCss.add(file);
    html = html.replace("</head>", `${inlineCss(`/_next/static/chunks/${file}`)}</head>`);
  }
}
const markerIndex = deferredScripts.findIndex((tag) => tag.startsWith('<script id="_R_">'));
const extraScripts = chunkFiles
  .filter((file) => file.endsWith(".js") && !seenChunks.has(file))
  .map((file) => {
    seenChunks.add(file);
    return inlineChunk(`/_next/static/chunks/${file}`);
  });
if (extraScripts.length > 0) {
  deferredScripts.splice(markerIndex < 0 ? 0 : markerIndex, 0, ...extraScripts);
}

html = html.replace(/<link rel="preload" as="(?:script|image)"[^>]*\/>/g, "");
html = html.replace(/<link rel="manifest"[^>]*\/>/g, "");
html = html.replace(/<link rel="(?:icon|apple-touch-icon)"[^>]*\/>/g, "");
html = html.replace(/<link rel="modulepreload"[^>]*\/>/g, "");

html = html.replace(/<img\b[^>]*>/g, (tag) =>
  tag
    .replace(/\ssrcSet="[^"]*"/gi, "")
    .replace(/\simageSrcSet="[^"]*"/gi, "")
    .replace(/\simageSizes="[^"]*"/gi, "")
    .replace(/\ssizes="[^"]*"/gi, ""),
);

html = inlineAssets(html);

if (deferredScripts.length > 0) {
  const bodyClose = html.lastIndexOf("</body>");
  html = `${html.slice(0, bodyClose)}${deferredScripts.join("")}${html.slice(bodyClose)}`;
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, html);
console.log(
  `Wrote ${outFile.slice(root.length + 1)} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KiB)`,
);
