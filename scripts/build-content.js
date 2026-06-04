const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const contentDir = path.join(root, "content");
const generatedDir = path.join(contentDir, "generated");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

function slugFromFile(filePath) {
  return path.basename(filePath, ".json");
}

function readCollection(collectionName) {
  const dir = path.join(contentDir, collectionName);
  ensureDir(dir);

  return fs
    .readdirSync(dir)
    .filter((fileName) => fileName.endsWith(".json"))
    .sort((a, b) => a.localeCompare(b))
    .map((fileName) => {
      const filePath = path.join(dir, fileName);
      const item = readJson(filePath);
      return {
        id: item.id || slugFromFile(filePath),
        slug: item.slug || slugFromFile(filePath),
        ...item
      };
    });
}

function writeGenerated(fileName, data) {
  ensureDir(generatedDir);
  fs.writeFileSync(
    path.join(generatedDir, fileName),
    `${JSON.stringify(data, null, 2)}\n`,
    "utf8"
  );
}

function readOptionalJson(fileName, defaultValue) {
  const filePath = path.join(contentDir, fileName);
  if (!fs.existsSync(filePath)) return defaultValue;
  return readJson(filePath);
}

function writeSitemap(canonicalUrl) {
  const baseUrl = String(canonicalUrl || "https://jabalo-escape.netlify.app/").replace(/\/+$/, "");
  const urls = [
    ["/", "weekly", "1.0"],
    ["/#packages", "weekly", "0.9"],
    ["/#destinations", "monthly", "0.8"],
    ["/#gallery", "monthly", "0.7"],
    ["/#about", "monthly", "0.7"],
    ["/#contact", "monthly", "0.8"]
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([url, changefreq, priority]) => `  <url>
    <loc>${baseUrl}${url === "/" ? "/" : url}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(root, "sitemap.xml"), xml, "utf8");
}

function writeRobots(canonicalUrl) {
  const baseUrl = String(canonicalUrl || "https://jabalo-escape.netlify.app/").replace(/\/+$/, "");
  fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`, "utf8");
}

function build() {
  const tours = readCollection("tours");
  const destinations = readCollection("destinations");
  const gallery = readCollection("gallery");
  const seo = readOptionalJson("seo.json", {});

  writeGenerated("tours.json", tours);
  writeGenerated("destinations.json", destinations);
  writeGenerated("gallery.json", gallery);
  writeSitemap(seo.canonical_url);
  writeRobots(seo.canonical_url);

  console.log(`Generated ${tours.length} tours, ${destinations.length} destinations, ${gallery.length} gallery items.`);
}

build();
