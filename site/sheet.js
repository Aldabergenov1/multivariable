// The calculator on a phone: a sheet over the lesson, folded into a strip ('min'), on half of the screen or on all of it.
//
// The sheet only slides. Resizing the calculator makes the browser allocate all its canvases again, and a phone
// closes a page that does this many times in a row. So sizes and motion are in site.css (transform and transition),
// and here are the state and the gesture. The calculator changes its size once per transition between half and full.
const $ = (id) => document.getElementById(id);

/** onChange(folded) is called after every change of state and when a finger starts pulling the folded sheet up. */
export function createSheet(onChange) {
  const box = $('calc'), handle = $('sheet'), body = document.body;
  let state = 'min', titles = null;
  body.dataset.sheet = state;

  function set(next) {
    state = next;
    body.dataset.sheet = state;
    label();
    onChange(state === 'min');
  }

  function label() {
    $('sheet-toggle').setAttribute('aria-expanded', state !== 'min');
    if (!titles) return;
    $('sheet-toggle').title = state === 'min' ? titles.unfold : titles.fold;
    $('sheet-size').title = state === 'full' ? titles.half : titles.full;
    $('sheet-size').setAttribute('aria-label', $('sheet-size').title);
  }

  const toggle = () => set(state === 'min' ? 'half' : 'min');
  $('sheet-size').onclick = () => set(state === 'full' ? 'half' : 'full');
  $('sheet-toggle').onclick = (e) => { if (e.detail === 0) toggle(); }; // keyboard; taps are handled below together with dragging

  // ---------- pulling with a finger ----------

  let pull = null; // { y, shift: where the sheet was, moved, last, time, speed: px/ms, up > 0, stops }

  /** How far down each state moves the sheet, in pixels. The share of the screen for 'half' is set in site.css. */
  function stops() {
    const height = box.offsetHeight, share = parseFloat(getComputedStyle(box).getPropertyValue('--half-share'));
    return { full: 0, half: Math.max(0, height - share * window.innerHeight), min: height - handle.offsetHeight };
  }

  handle.addEventListener('pointerdown', (e) => {
    if (pull || e.button !== 0 || e.target.closest('#sheet-size')) return;
    handle.setPointerCapture(e.pointerId);
    const shift = new DOMMatrix(getComputedStyle(box).transform).m42; // it may still be sliding
    pull = { id: e.pointerId, y: e.clientY, shift, moved: false, last: e.clientY, time: e.timeStamp, speed: 0, stops: stops() };
  });

  handle.addEventListener('pointermove', (e) => {
    if (pull?.id !== e.pointerId) return;
    if (!pull.moved && Math.abs(e.clientY - pull.y) < 6) return;
    if (!pull.moved) { pull.moved = true; body.classList.add('pulling'); onChange(false); }
    if (e.timeStamp > pull.time) pull.speed = (pull.last - e.clientY) / (e.timeStamp - pull.time);
    pull.last = e.clientY; pull.time = e.timeStamp;
    pull.now = Math.max(0, Math.min(pull.stops.min, pull.shift + e.clientY - pull.y));
    if (pull.now < pull.stops.half - 8) body.classList.add('tall'); // stays until the finger is lifted
    box.style.transform = `translateY(${pull.now}px)`;
  });

  function release(e) {
    if (pull?.id !== e.pointerId) return;
    const { moved, speed, now, stops: at } = pull;
    pull = null;
    body.classList.remove('pulling', 'tall');
    box.style.transform = '';
    if (e.type === 'pointercancel') { set(state); return; }
    if (!moved) { toggle(); return; }
    const states = ['min', 'half', 'full'];
    const flick = Math.abs(speed) > 0.45 && states.filter((s) => (speed > 0 ? at[s] < now : at[s] > now));
    set(flick && flick.length ? flick.at(speed > 0 ? 0 : -1) : states.reduce((a, b) => (Math.abs(at[b] - now) < Math.abs(at[a] - now) ? b : a)));
  }
  handle.addEventListener('pointerup', release);
  handle.addEventListener('pointercancel', release);

  // Safari does not shrink the page for the keyboard, so the sheet is lifted above it by hand.
  window.visualViewport?.addEventListener('resize', () => {
    const v = window.visualViewport, hidden = window.innerHeight - v.height - v.offsetTop;
    const typing = document.activeElement?.tagName === 'IFRAME' && v.scale === 1 && hidden > 80;
    box.style.setProperty('--keyboard', typing ? `${Math.round(hidden)}px` : '0px');
  });

  return {
    get folded() { return state === 'min'; },
    open() { if (state === 'min') set('half'); },
    fold() { if (state !== 'min') set('min'); },
    /** t: { fold, unfold, half, full }, button titles in the current language. */
    translate(t) { titles = t; label(); },
  };
}
