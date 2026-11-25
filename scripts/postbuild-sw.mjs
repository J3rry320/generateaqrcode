import fs from "fs";
import path from "path";

const outDir = path.resolve(process.cwd(), "out");

if (!fs.existsSync(outDir)) {
  console.error("out/ directory does not exist. Run next build first.");
  process.exit(1);
}

// Recursively find static files to precache
function getFiles(dir, base = "") {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const relPath = path.join(base, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(filePath, relPath));
    } else {
      // Precache HTML, CSS, JS, SVG, WebP, JSON — exclude social OG cards & crawler files
      const normalized = relPath.replace(/\\/g, "/");
      const isExcluded =
        normalized.startsWith("og/") ||
        normalized === "sitemap.xml" ||
        normalized === "robots.txt" ||
        file.endsWith("sw.js");
      if (!isExcluded && /\.(html|js|css|svg|png|webp|json|txt)$/.test(file)) {
        results.push("/" + normalized);
      }
    }
  }
  return results;
}

const assets = getFiles(outDir);
const cacheVersion = "gaqr-v" + Date.now();

const swContent = `// GenerateAQRCode Offline Service Worker
const CACHE_NAME = "${cacheVersion}";
const PRECACHE_URLS = ${JSON.stringify(assets, null, 2)};

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn("Some precache assets failed:", err);
      });
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  // Only handle GET requests
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Cache-first for static immutable assets
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        return cached || fetch(event.request).then((response) => {
          if (response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // Network-first with cache fallback for navigation / pages
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return response;
      })
      .catch(() => {
        return caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return caches.match("/");
          }
        });
      })
  );
});
`;

fs.writeFileSync(path.join(outDir, "sw.js"), swContent, "utf8");
console.log(`✓ Successfully generated out/sw.js precaching ${assets.length} assets.`);
