const FEEDS = [
  { source: "Altar7", url: "https://altar7.com/feed/" },
  { source: "ZonaVertical", url: "https://zonavertical.com/feed/" },
  { source: "Reactivoz", url: "https://reactivoz.com/feed/" },
  { source: "HeavenTurn", url: "https://heaventurn.com/feed/" }
];

const FALLBACK_ITEMS = [
  { source: "Altar7", title: "Novedades y estrenos cristianos 2026", link: "https://altar7.com/" },
  { source: "ZonaVertical", title: "Lanzamientos de adoración y pop", link: "https://zonavertical.com/" },
  { source: "Reactivoz", title: "Música urbana y alabanza actual", link: "https://reactivoz.com/" },
  { source: "HeavenTurn", title: "Selección de sencillos 2026", link: "https://heaventurn.com/" }
];

function decodeEntities(str = "") {
  return str
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function parseRssItems(xml, source, limit = 4) {
  const itemMatches = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];
  const items = [];

  for (const m of itemMatches.slice(0, limit)) {
    const block = m[1];
    const title = decodeEntities((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "");
    const link = decodeEntities((block.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || "");
    if (title) items.push({ source, title, link });
  }
  return items;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=86400");

  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const r = await fetch(feed.url, {
          signal: controller.signal,
          headers: { "User-Agent": "RadioFE418-Bot/1.0" }
        });
        if (!r.ok) return [];
        const xml = await r.text();
        return parseRssItems(xml, feed.source, 3);
      } finally {
        clearTimeout(timer);
      }
    })
  );

  const merged = results
    .filter((r) => r.status === "fulfilled")
    .flatMap((r) => r.value)
    .slice(0, 16);

  return res.status(200).json({
    ok: true,
    updatedAt: new Date().toISOString(),
    items: merged.length ? merged : FALLBACK_ITEMS
  });
}