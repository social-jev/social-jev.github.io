import { useEffect, useState } from "react";
import { activeNews } from "./news.js";
import "./news.css";

export function NewsTicker() {
  const [items, setItems] = useState([]);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const load = async (path) => {
      const response = await fetch(path, { signal: controller.signal });
      return response.ok ? response.json() : [];
    };
    Promise.all([load("/news.json"), load("/package-news.json")]).then((feeds) => {
      setItems(activeNews(feeds.flat()));
    }).catch(error => {
      if (!controller.signal.aborted) console.error(error);
    });
    return () => controller.abort();
  }, []);
  if (!items.length) return null;
  return (
    <aside className="news" aria-label="News">
      <button onClick={() => setPaused(!paused)} aria-label={paused ? "Resume news" : "Pause news"}>
        News {paused ? "▶" : "Ⅱ"}
      </button>
      <div className="news-window">
        <div className="news-track" data-paused={paused}>
          {[false, true].map(copy => (
            <div className="news-group" key={String(copy)} aria-hidden={copy}>
              {items.map(item => (
                <a key={item.topic + item.date} href={item.url} tabIndex={copy ? -1 : 0}>
                  <strong>{item.topic}</strong> [{item.date.slice(0, 10).split("-").reverse().join(".")}] - {item.headline}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
