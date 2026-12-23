export function activeNews(items, now = Date.now()) {
  return items.filter(({ date }) => {
    const age = now - Date.parse(date);
    return age >= 0 && age < 30 * 86400000;
  }).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
