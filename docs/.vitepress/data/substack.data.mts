import { readFileSync } from "node:fs";
import { defineLoader } from "vitepress";

export interface Post {
  title: string;
  link: string;
  isoDate: string;
  excerpt: string;
  imageUrl: string | null;
}

declare const data: Post[];
export { data };

const FEED_URL = "https://rahulrumalla.substack.com/feed";
const POST_HOSTS = ["rahulrumalla.substack.com"];
const IMAGE_HOSTS = ["substackcdn.com", "substack-post-media.s3.amazonaws.com"];
const MAX_POSTS = 10;
const MAX_EXCERPT = 400;

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code: string) => {
    if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? match;
    const point = /^#x/i.test(code)
      ? parseInt(code.slice(2), 16)
      : parseInt(code.slice(1), 10);
    return point <= 0x10ffff ? String.fromCodePoint(point) : match;
  });
}

function readTag(item: string, tag: string): string {
  const raw = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? "";
  const text = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return decodeEntities(text.replace(/<[^>]*>/g, "")).trim();
}

// Only accept https links to hosts we expect, so a bad feed can't add others.
function safeUrl(value: string, hosts: string[]): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && hosts.includes(url.host)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function parseFeed(xml: string): Post[] {
  const posts: Post[] = [];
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

export default defineLoader({
  async load(): Promise<Post[]> {
    try {
      const response = await fetch(FEED_URL, {
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const posts = parseFeed(await response.text());
      if (posts.length === 0) throw new Error("no valid posts in the feed");
      console.log(`Loaded ${posts.length} posts from Substack.`);
      return posts;
    } catch (error) {
      // The daily rebuild sets this. Failing there keeps the published site.
      if (process.env.REQUIRE_SUBSTACK_FEED === "true") throw error;
      console.warn(`Substack feed unavailable, using saved posts: ${error}`);
      return JSON.parse(
        readFileSync(new URL("./substack-fallback.json", import.meta.url), "utf8"),
      );
    }
  },
});
