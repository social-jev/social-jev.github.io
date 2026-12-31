import { readFile, writeFile } from "node:fs/promises";

const { tag, title, published } = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH)).client_payload;
const path = process.argv[2];
const previous = JSON.parse(await readFile(path));
if (previous.some(item => Date.parse(item.date) > Date.parse(published))) process.exit(0);

const headline = title.trim();
const versionOnly = headline.replace(/^social-?jev\s*/i, "").replace(/^v/, "") === tag.slice(1);
// Keep the publication date even for silent releases so retries cannot revive old news.
const latest = {
  topic: "social-jev " + tag,
  date: published,
  headline: versionOnly ? "" : headline,
  url: "https://github.com/social-jev/social-jev/releases/tag/" + encodeURIComponent(tag),
};
await writeFile(path, JSON.stringify([latest], null, 2) + "\n");
