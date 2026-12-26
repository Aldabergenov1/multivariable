// Matching of a query with pieces of lessons. No DOM here: tests use the same rules as the page.

const normal = (text) => text.toLowerCase().replace(/ё/g, 'е');
export const wordsOf = (text) => normal(text).match(/[\p{L}\p{N}]+/gu) || [];

/** Beginning of a word that survives declension: «лемма» also finds «лемме», «Жордана» finds «Жордан». */
const stem = (word) => (word.length > 4 ? word.slice(0, Math.max(4, word.length - 2)) : word);

const WEIGHT = { lesson: 40, def: 6, example: 3, heading: 3 }; // a lesson with all the words in its title is what was looked for

/**
 * parts: [{ title, text, kind, also? }], also is found but not shown: other names of the same thing. Returns those that contain every word of the query, the best first.
 * A match in the title is worth more than in the text, whole words and words standing together more than scattered ones.
 */
export function find(query, parts) {
  const words = wordsOf(query);
  if (!words.length) return [];
  const stems = words.map(stem);
  const starts = (list, s) => list.some((w) => w.startsWith(s));
  const together = (list) => list.some((_, k) => stems.every((s, i) => list[k + i]?.startsWith(s)));
  const scored = [];
  for (const part of parts) {
    part.words ??= { title: wordsOf(part.title), text: wordsOf(`${part.text} ${part.also || ''}`) };
    const { title, text } = part.words;
    if (!stems.every((s) => starts(title, s) || starts(text, s))) continue;
    let score = WEIGHT[part.kind] || 0;
    stems.forEach((s, k) => { score += (starts(title, s) ? 10 : 0) + (title.includes(words[k]) || text.includes(words[k]) ? 2 : 0); });
    if (stems.length > 1) score += together(title) ? 20 : together(text) ? 16 : 0; // a phrase beats scattered words even in a title
    if (title[0]?.startsWith(stems[0])) score += 4; // «вычет»: the definition of the residue goes before its meaning
    scored.push([score, part]);
  }
  return scored.sort((a, b) => b[0] - a[0]).map(([, part]) => part); // equal ones stay in the order of the course
}

/** Position in the text where the query is best seen: the words together, or the first one of them. -1 if only the title matches. */
export function placeOf(query, text) {
  const stems = wordsOf(query).map(stem), low = normal(text);
  const word = (s) => `(?<![\\p{L}\\p{N}])${s}[\\p{L}\\p{N}]*`;
  for (const pattern of [stems.map(word).join('[^\\p{L}\\p{N}]+'), stems.map(word).join('|')]) {
    const at = low.search(new RegExp(pattern, 'u'));
    if (at >= 0) return at;
  }
  return -1;
}
