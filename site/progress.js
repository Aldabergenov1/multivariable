// What the reader has done: finished lessons, solved problems, the last lesson and the place in each of them.
// Everything lives in the storage of this browser; a link carries it to another one.

const KEYS = { done: 'done', solved: 'solved', last: 'last', places: 'places' };

const pack = (value) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unpack = (code) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));

/**
 * store: { get(key, fallback), set(key, text), json(key, fallback) }; lessons: [{ id, tasks }] in the order of the course.
 * The storage is read at every question, so two open tabs do not erase each other's marks.
 */
export function createProgress(store, lessons) {
  const known = new Map(lessons.map((l) => [l.id, l]));
  const list = (value) => (Array.isArray(value) ? value : []);
  const object = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
  const done = () => new Set(list(store.json(KEYS.done, [])).filter((id) => known.has(id)));
  const solved = () => object(store.json(KEYS.solved, {}));
  const places = () => object(store.json(KEYS.places, {}));
  const save = (key, value) => store.set(key, JSON.stringify(value));
  const last = () => { const id = store.get(KEYS.last, ''); return known.has(id) ? id : null; };
  const solvedIn = (id) => new Set(list(solved()[id]).filter((n) => Number.isInteger(n) && n >= 0 && n < known.get(id).tasks));

  const self = {
    isDone: (id) => done().has(id),
    mark(id, on) { const all = done(); if (on) all.add(id); else all.delete(id); save(KEYS.done, [...all]); },
    /** Numbers of the solved problems of a lesson. */
    solvedIn,
    /** Remembers a solved problem; a lesson with all problems solved becomes finished. */
    solve(id, n) {
      const mine = solvedIn(id).add(n);
      save(KEYS.solved, { ...solved(), [id]: [...mine] });
      if (mine.size === known.get(id).tasks) self.mark(id, true);
    },
    /** The lesson opened last, or null. */
    get last() { return last(); },
    visit(id) { store.set(KEYS.last, id); },
    /** Number of the block where the reader stopped, 0 for the beginning. */
    place: (id) => { const n = places()[id]; return Number.isInteger(n) && n > 0 ? n : 0; },
    setPlace(id, n) {
      if (self.place(id) === n) return;
      const all = places();
      if (n > 0) all[id] = n; else delete all[id];
      save(KEYS.places, all);
    },
    get empty() { return done().size === 0 && !lessons.some((l) => solvedIn(l.id).size); },
    /**
     * Where to go from the map: { id, kind }. The last lesson if it is not finished, otherwise the nearest unfinished one after it.
     * kind: 'start' for a newcomer, 'resume', or 'repeat' when everything is finished.
     */
    next() {
      const from = lessons.findIndex((l) => l.id === last()), all = done();
      if (from < 0 && !all.size) return { id: lessons[0].id, kind: 'start' };
      const order = [...lessons.slice(Math.max(0, from)), ...lessons.slice(0, Math.max(0, from))], open = order.find((l) => !all.has(l.id));
      return open ? { id: open.id, kind: 'resume' } : { id: lessons[0].id, kind: 'repeat' };
    },

    /** Code for a link: marks, problems as bit masks, the last lesson. Places are left out, they depend on nothing important. */
    code() {
      const masks = {};
      for (const { id } of lessons) { const mask = [...solvedIn(id)].reduce((m, n) => m | (1 << n), 0); if (mask) masks[id] = mask; }
      return pack({ d: [...done()], s: masks, l: last() });
    },
    /**
     * Reads a code from a link. Returns null if it is damaged, otherwise { lessons, tasks, apply() }: how much new it brings.
     * apply only adds: nothing done in this browser disappears. Unknown lessons and problems are skipped.
     */
    read(code) {
      let data;
      try { data = object(unpack(code)); } catch { return null; }
      if (!Array.isArray(data.d) || typeof data.s !== 'object') return null;
      const marks = data.d.filter((id) => known.has(id) && !self.isDone(id)), tasks = [];
      for (const [id, mask] of Object.entries(object(data.s))) {
        if (!known.has(id) || !Number.isInteger(mask)) continue;
        const mine = solvedIn(id);
        for (let n = 0; n < known.get(id).tasks; n++) if (mask & (1 << n) && !mine.has(n)) tasks.push([id, n]);
      }
      return {
        lessons: new Set(marks).size, tasks: tasks.length,
        apply() {
          for (const id of marks) self.mark(id, true);
          for (const [id, n] of tasks) self.solve(id, n);
          if (known.has(data.l)) self.visit(data.l);
        },
      };
    },
  };
  return self;
}
