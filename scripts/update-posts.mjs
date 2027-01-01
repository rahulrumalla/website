// Saves the latest Substack posts for the Writing page. Run: npm run posts:update
// This runs on your computer rather than in the site build, because Substack
// refuses requests from GitHub's servers.
import { writeFileSync } from "node:fs";

const FEED_URL = "https://rahulrumalla.substack.com/feed";
const POST_HOSTS = ["rahulrumalla.substack.com"];
const IMAGE_HOSTS = ["substackcdn.com", "substack-post-media.s3.amazonaws.com"];
const OUTPUT = new URL("../docs/.vitepress/data/posts.json", import.meta.url);
const MAX_POSTS = 10;
const MAX_EXCERPT = 400;

const ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text) {
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code) => {
    if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? match;
    const point = /^#x/i.test(code)
      ? parseInt(code.slice(2), 16)
      : parseInt(code.slice(1), 10);
    return point <= 0x10ffff ? String.fromCodePoint(point) : match;
  });
}

function readTag(item, tag) {
  const raw = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? "";
  const text = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return decodeEntities(text.replace(/<[^>]*>/g, "")).trim();
}

// Only accept https links to hosts we expect, so a bad feed can't add others.
function safeUrl(value, hosts) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && hosts.includes(url.host)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function parseFeed(xml) {
  const posts = [];
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = readTag(item, "title");
    const link = safeUrl(readTag(item, "link"), POST_HOSTS);
    const date = new Date(readTag(item, "pubDate"));
    if (!title || !link || Number.isNaN(date.getTime())) continue;

    const description = readTag(item, "description");
    const image = item.match(/<enclosure\s[^>]*?url="([^"]*)"/)?.[1] ?? "";
    posts.push({
      title,
      link,
      isoDate: date.toISOString(),
      excerpt:
        description.length > MAX_EXCERPT
          ? description.slice(0, MAX_EXCERPT).trimEnd() + "..."
          : description,
      imageUrl: safeUrl(decodeEntities(image), IMAGE_HOSTS),
    });
  }
  return posts.slice(0, MAX_POSTS);
}

const response = await fetch(FEED_URL, { signal: AbortSignal.timeout(15_000) });
if (!response.ok) throw new Error(`Substack returned HTTP ${response.status}`);
const posts = parseFeed(await response.text());
if (posts.length === 0) throw new Error("No valid posts found in the feed");

writeFileSync(OUTPUT, JSON.stringify(posts, null, 2) + "\n");
console.log(`Saved ${posts.length} posts. Latest: ${posts[0].title}`);
