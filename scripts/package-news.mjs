import { readFile, writeFile } from "node:fs/promises";
import { activeNews } from "../src/news.js";

const { tag, title, published } = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH)).client_payload;
const path = process.argv[2];
const previous = JSON.parse(await readFile(path));
const topic = "social-jev " + tag;
const items = previous.filter(item => item.topic !== topic);
const headline = title.trim();
if (headline && headline.replace(/^social-?jev\s*/i, "").replace(/^v/, "") !== tag.slice(1)) {
  items.push({ topic, date: published, headline,
    url: "https://github.com/social-jev/social-jev/releases/tag/" + encodeURIComponent(tag) });
}
await writeFile(path, JSON.stringify(activeNews(items), null, 2) + "\n");
