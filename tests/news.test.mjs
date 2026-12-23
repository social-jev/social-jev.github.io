import test from "node:test";
import assert from "node:assert/strict";
import { activeNews } from "../src/news.js";

test("news runs for 30 days from publication, newest first", () => {
  const items = [
    { date: "2026-01-01T12:00:00Z" },
    { date: "2026-01-01T12:00:01Z" },
    { date: "2026-01-31T12:00:00Z" },
    { date: "2026-02-01" },
  ];
  assert.deepEqual(activeNews(items, Date.parse("2026-01-31T12:00:00Z")), [items[2], items[1]]);
});
