#!/usr/bin/env node

import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const captureDir = path.join(projectRoot, "capture");
const vendorRoot = path.join(projectRoot, "vendor");
const assetsRoot = path.join(projectRoot, "assets");

const SOURCE_ORIGIN = "https://savoryblog.framer.website";
const SOURCE_HOST = "savoryblog.framer.website";
const MIRRORABLE_HOSTS = new Set([SOURCE_HOST, "framerusercontent.com", "fonts.gstatic.com"]);
const TEXT_EXTENSIONS = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".mjs",
  ".svg",
  ".txt",
  ".xml",
]);
const ABSOLUTE_URL_RE = /https?:\/\/[^\s"'`<>,\\)]+/g;
const IMPORT_SPECIFIER_RE =
  /\b(?:import|export)\s*(?:[^"'()]*?\bfrom\s*)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;
const CSS_URL_RE = /url\(([^)]+)\)/g;
const SRCSET_ATTR_RE = /srcset=["']([^"']+)["']/g;

const discoveredPages = new Map();
const downloadedAssets = new Map();
const textAssetSources = new Map();
const queuedAssets = new Set();
const assetQueue = [];

function normalizeAbsoluteUrl(value, baseUrl) {
  if (!value) {
    return null;
  }

  const cleaned = value
    .trim()
    .replace(/^["']/, "")
    .replace(/["']$/, "")
    .replace(/^&quot;/, "")
    .replace(/&quot;$/, "")
    .replace(/^&#39;/, "")
    .replace(/&#39;$/, "")
    .replace(/&amp;/g, "&");

  try {
    return new URL(cleaned, baseUrl).href;
  } catch {
    return null;
  }
}

function shouldMirror(urlString) {
  try {
    const url = new URL(urlString);
    return MIRRORABLE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function toLocalAssetPath(remoteUrl) {
  const url = new URL(remoteUrl);
  const pathname = decodeURIComponent(url.pathname);
  const suffix = url.search
    ? `__${encodeURIComponent(url.search.slice(1)).replace(/%/g, "_")}`
    : "";
  const ext = path.extname(pathname);
  const dirname = path.dirname(pathname).replace(/^\/+/, "");
  const basename = path.basename(pathname, ext);

  if (url.hostname === "framerusercontent.com") {
    return path.join(projectRoot, "vendor", "framer", dirname, `${basename}${suffix}${ext}`);
  }

  if (url.hostname === "fonts.gstatic.com") {
    return path.join(projectRoot, "vendor", "gstatic", dirname, `${basename}${suffix}${ext}`);
  }

  throw new Error(`Unexpected asset host: ${url.hostname}`);
}

function routeToRemoteUrl(route) {
  if (route === "/") {
    return `${SOURCE_ORIGIN}/`;
  }

  return new URL(route, SOURCE_ORIGIN).href;
}

function routeToLocalPagePath(route) {
  if (route === "/") {
    return path.join(projectRoot, "index.html");
  }

  const trimmed = route.replace(/^\/+|\/+$/g, "");
  return path.join(projectRoot, trimmed, "index.html");
}

function relativeHref(fromFile, toFile) {
  return path.relative(path.dirname(fromFile), toFile).split(path.sep).join("/");
}

function enqueueAsset(remoteUrl) {
  if (!shouldMirror(remoteUrl)) {
    return;
  }

  const url = new URL(remoteUrl);
  if (url.hostname === SOURCE_HOST) {
    return;
  }

  if (!path.extname(url.pathname)) {
    return;
  }

  if (url.pathname === "/" && !url.search && !url.hash) {
    return;
  }

  if (queuedAssets.has(remoteUrl)) {
    return;
  }

  queuedAssets.add(remoteUrl);
  assetQueue.push(remoteUrl);
}

function extractAbsoluteUrls(text, baseUrl) {
  const urls = new Set();

  for (const match of text.matchAll(ABSOLUTE_URL_RE)) {
    const absolute = normalizeAbsoluteUrl(match[0], baseUrl);
    if (absolute && shouldMirror(absolute)) {
      urls.add(absolute);
    }
  }

  for (const match of text.matchAll(SRCSET_ATTR_RE)) {
    const candidates = match[1].split(",");
    for (const candidate of candidates) {
      const urlPart = candidate.trim().split(/\s+/)[0];
      const absolute = normalizeAbsoluteUrl(urlPart, baseUrl);
      if (absolute && shouldMirror(absolute)) {
        urls.add(absolute);
      }
    }
  }

  return urls;
}

function extractRelativeTextDependencies(text, currentUrl) {
  const urls = new Set();

  for (const match of text.matchAll(IMPORT_SPECIFIER_RE)) {
    const specifier = match[1] || match[2];
    if (!specifier || (!specifier.startsWith(".") && !specifier.startsWith("/"))) {
      continue;
    }

    const absolute = normalizeAbsoluteUrl(specifier, currentUrl);
    if (absolute && shouldMirror(absolute)) {
      urls.add(absolute);
    }
  }

  for (const match of text.matchAll(CSS_URL_RE)) {
    const absolute = normalizeAbsoluteUrl(match[1], currentUrl);
    if (absolute && shouldMirror(absolute)) {
      urls.add(absolute);
    }
  }

  return urls;
}

function rewriteMirroredUrls(content, fromFile) {
  const replacements = [];

  for (const [remoteUrl, localFile] of downloadedAssets) {
    const localHref = relativeHref(fromFile, localFile);
    replacements.push([remoteUrl, localHref]);

    if (remoteUrl.includes("&")) {
      replacements.push([remoteUrl.replace(/&/g, "&amp;"), localHref]);
    }
  }

  for (const [route, localFile] of discoveredPages) {
    const pageUrl = routeToRemoteUrl(route);
    replacements.push([pageUrl, relativeHref(fromFile, localFile)]);

    if (route === "/") {
      replacements.push([SOURCE_ORIGIN, relativeHref(fromFile, localFile)]);
    }
  }

  replacements.sort((left, right) => right[0].length - left[0].length);

  let rewritten = content;
  for (const [remoteUrl, localValue] of replacements) {
    rewritten = rewritten.split(remoteUrl).join(localValue);
  }

  return rewritten;
}

function injectStandaloneEnhancements(html, pageFile) {
  const cssHref = relativeHref(pageFile, path.join(assetsRoot, "standalone.css"));
  const jsHref = relativeHref(pageFile, path.join(assetsRoot, "standalone.js"));

  let output = html.replace(
    /<script>try\{if\(localStorage\.(?:getItem|get)\("__framer_force_showing_editorbar_since"\)\)\{.*?<\/script>\s*/s,
    "",
  );

  output = output.replace(/<meta name="generator" content="Framer [^"]+">/, '<meta name="generator" content="Standalone static export">');

  output = output.replace(
    "</head>",
    `\t<link rel="stylesheet" href="${cssHref}">\n</head>`,
  );

  output = output.replace(
    "</body>",
    `\n<script src="${jsHref}" defer></script>\n</body>`,
  );

  return output;
}

function stripExternalRuntimeTags(html) {
  let output = html.replace(
    /<link(?=[^>]*rel="preconnect")(?=[^>]*href="https:\/\/(?:fonts\.gstatic\.com|framerusercontent\.com)")[^>]*>\s*/g,
    "",
  );

  output = output.replace(
    /<script async src="https:\/\/events\.framer\.com\/script\?v=2"[^>]*><\/script>\s*/g,
    "",
  );

  return output;
}

function stripBrokenClientRuntime(html) {
  let output = html.replace(/<link rel="modulepreload"[^>]*>/g, "");

  output = output.replace(
    /<script type="module"[^>]*data-framer-bundle="main"[^>]*><\/script>/g,
    "",
  );

  output = output.replace(
    /<script type="framer\/handover" id="__framer__handoverData">[\s\S]*?<\/script>/g,
    "",
  );

  return output;
}

function stubStandaloneDependencies(html, route) {
  let output = html.replace(/href="https:\/\/www\.framer\.com"/g, 'href="./"');

  if (route === "/shop") {
    output = output.replace(
      /href="https:\/\/www\.framer\.com\/"/g,
      'href="#shop-stub" data-standalone-shop-link="true"',
    );
  }

  return output;
}

function looksLikeText(remoteUrl, response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.startsWith("text/")) {
    return true;
  }

  if (
    contentType.includes("application/json") ||
    contentType.includes("application/javascript") ||
    contentType.includes("text/javascript") ||
    contentType.includes("application/xml") ||
    contentType.includes("image/svg+xml")
  ) {
    return true;
  }

  return TEXT_EXTENSIONS.has(path.extname(new URL(remoteUrl).pathname).toLowerCase());
}

async function fetchText(remoteUrl, options = {}) {
  const { allowNotFound = false } = options;
  const response = await fetch(remoteUrl, {
    headers: {
      "accept-language": "en-US,en;q=0.9",
      "user-agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    },
  });

  if (!response.ok && !(allowNotFound && response.status === 404)) {
    throw new Error(`Failed to fetch ${remoteUrl}: ${response.status}`);
  }

  return response.text();
}

async function fetchPages(routes) {
  for (const route of routes) {
    const remoteUrl = routeToRemoteUrl(route);
    const localFile = routeToLocalPagePath(route);
    const rawHtml = await fetchText(remoteUrl, { allowNotFound: route === "/404" });

    discoveredPages.set(route, localFile);

    const capturePath =
      route === "/"
        ? path.join(captureDir, "pages", "index.raw.html")
        : path.join(captureDir, "pages", route.replace(/^\/+/, ""), "index.raw.html");

    await mkdir(path.dirname(capturePath), { recursive: true });
    await writeFile(capturePath, rawHtml, "utf8");

    for (const url of extractAbsoluteUrls(rawHtml, remoteUrl)) {
      enqueueAsset(url);
    }
  }
}

async function downloadQueuedAssets() {
  while (assetQueue.length > 0) {
    const remoteUrl = assetQueue.shift();
    if (downloadedAssets.has(remoteUrl)) {
      continue;
    }

    const localFile = toLocalAssetPath(remoteUrl);
    const response = await fetch(remoteUrl, {
      headers: {
        "accept-language": "en-US,en;q=0.9",
        "user-agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to download ${remoteUrl}: ${response.status}`);
    }

    await mkdir(path.dirname(localFile), { recursive: true });

    if (looksLikeText(remoteUrl, response)) {
      const text = await response.text();
      const dependencies = new Set([
        ...extractAbsoluteUrls(text, remoteUrl),
        ...extractRelativeTextDependencies(text, remoteUrl),
      ]);

      for (const dependency of dependencies) {
        enqueueAsset(dependency);
      }

      downloadedAssets.set(remoteUrl, localFile);
      textAssetSources.set(remoteUrl, text);
      continue;
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    downloadedAssets.set(remoteUrl, localFile);
    await writeFile(localFile, buffer);
  }
}

async function writeMirroredTextAssets() {
  for (const [remoteUrl, text] of textAssetSources) {
    const localFile = downloadedAssets.get(remoteUrl);
    let rewritten = rewriteMirroredUrls(text, localFile);
    rewritten = rewritten.replace(new RegExp(SOURCE_ORIGIN, "g"), ".");
    await writeFile(localFile, rewritten, "utf8");
  }
}

async function writeStandalonePages(routes) {
  for (const route of routes) {
    const remoteUrl = routeToRemoteUrl(route);
    const capturePath =
      route === "/"
        ? path.join(captureDir, "pages", "index.raw.html")
        : path.join(captureDir, "pages", route.replace(/^\/+/, ""), "index.raw.html");
    const pageFile = discoveredPages.get(route);
    const rawHtml = await readFile(capturePath, "utf8");

    let rewritten = rewriteMirroredUrls(rawHtml, pageFile);
    rewritten = stripExternalRuntimeTags(rewritten);
    rewritten = stripBrokenClientRuntime(rewritten);
    rewritten = stubStandaloneDependencies(rewritten, route);
    rewritten = rewritten.replace(
      /<link[^>]+href="https:\/\/framerusercontent\.com\/sites\/icons\/default-favicon-light\.v1\.png"[^>]*>/g,
      "",
    );
    rewritten = rewritten.replace(
      /<link[^>]+href="https:\/\/framerusercontent\.com\/sites\/icons\/default-favicon-dark\.v1\.png"[^>]*>/g,
      "",
    );
    rewritten = rewritten.replace(
      /<link rel="apple-touch-icon" href="https:\/\/framerusercontent\.com\/sites\/icons\/default-touch-icon\.v3\.png">/g,
      "",
    );
    rewritten = injectStandaloneEnhancements(rewritten, pageFile);

    await mkdir(path.dirname(pageFile), { recursive: true });
    await writeFile(pageFile, rewritten, "utf8");
  }

  const custom404Dir = path.join(projectRoot, "404", "index.html");
  const custom404Root = path.join(projectRoot, "404.html");
  const custom404Content = await readFile(custom404Dir, "utf8");
  const root404Content = custom404Content
    .replace(/\.\.\/vendor\//g, "./vendor/")
    .replace(/\.\.\/assets\//g, "./assets/");
  await writeFile(custom404Root, root404Content, "utf8");
}

async function ensureSupportingFiles(routes) {
  await writeFile(path.join(projectRoot, "routes.json"), `${JSON.stringify(routes, null, 2)}\n`, "utf8");
  await writeFile(path.join(projectRoot, ".nojekyll"), "", "utf8");
}

async function main() {
  const searchIndex = JSON.parse(await readFile(path.join(captureDir, "search-index.json"), "utf8"));
  const routes = Object.keys(searchIndex).sort();

  for (const route of routes) {
    discoveredPages.set(route, routeToLocalPagePath(route));
  }

  await rm(vendorRoot, { force: true, recursive: true });

  await fetchPages(routes);
  await downloadQueuedAssets();
  await writeMirroredTextAssets();
  await writeStandalonePages(routes);
  await ensureSupportingFiles(routes);

  console.log(`Captured ${routes.length} pages.`);
  console.log(`Downloaded ${downloadedAssets.size} mirrored assets.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
