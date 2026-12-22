import { scheduleBuild, type Assignment } from './build-schedule';

const root = document.documentElement;
const scene = document.querySelector<HTMLElement>('.editor')!;
const replay = document.querySelector<HTMLButtonElement>('[data-replay]')!;
const viewControls = document.querySelector<HTMLElement>('[data-viewport]')!;
const overlay = document.querySelector<HTMLElement>('.build-layer')!;
const cursorTemplate = document.querySelector<HTMLTemplateElement>('#build-cursor')!;
const frameTemplate = document.querySelector<HTMLTemplateElement>('#build-frame')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.28,.65,.25,1)';
const inks = ['#455ce7', '#496699', '#7651c3', '#286dab', '#5453ad', '#357374', '#6a49aa'];
let running: Animation[] = [];
let buildWidth = 0;
let buildHeight = 0;

// Keep the navigation marker on the section visible below the floating header.
const pricing = document.querySelector<HTMLElement>('#pakete')!;
const services = document.querySelector<HTMLElement>('#leistungen')!;
const servicesLink = document.querySelector<HTMLAnchorElement>('.nav-link[href="#leistungen"]')!;
const gallery = document.querySelector<HTMLElement>('#designs')!;
const designsLink = document.querySelector<HTMLAnchorElement>('.nav-link[href$="/designs/"]')!;
const studioLink = document.querySelector<HTMLAnchorElement>('.nav-link[href="#studio"]')!;
const pricingLink = document.querySelector<HTMLAnchorElement>('.nav-link[href="#pakete"]')!;
let currentLink: HTMLAnchorElement | null = studioLink;
function updateNavigation() {
  const { top, bottom } = pricing.getBoundingClientRect();
  const marker = Math.min(innerHeight * .4, 280);
  const active = services.getBoundingClientRect().top > marker ? studioLink
    : gallery.getBoundingClientRect().top > marker ? servicesLink : top > marker ? designsLink : bottom > marker ? pricingLink : null;
  if (active === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  active?.setAttribute('aria-current', 'location');
  currentLink = active;
}
updateNavigation();

viewControls.hidden = false;
for (const button of viewControls.querySelectorAll<HTMLButtonElement>('button')) {
  button.addEventListener('click', () => {
    scene.dataset.view = button.dataset.mode;
    for (const other of viewControls.querySelectorAll('button')) {
      other.setAttribute('aria-pressed', String(other === button));
    }
  });
}

function finishBuild() {
  delete root.dataset.intro;
  for (const animation of running) animation.cancel();
  running = [];
  overlay.replaceChildren();
}

type Gesture = 'align' | 'place' | 'write' | 'stretch' | 'sweep';
interface Task {
  element: HTMLElement;
  label: string;
  gesture: Gesture;
  box: DOMRect;
  centerY: number;
}
type Point = { x: number; y: number };

function collectTasks() {
  const tasks: Task[] = [];
  function add(selector: string, label: string, gesture: Gesture) {
    for (const element of document.querySelectorAll<HTMLElement>(selector)) {
      const box = element.getBoundingClientRect();
      if (!box.width || !box.height || box.top >= innerHeight || box.bottom <= 0) continue;
      const centerY = (Math.max(0, box.top) + Math.min(innerHeight, box.bottom)) / 2;
      tasks.push({ element, label: label || element.textContent!.trim(), gesture, box, centerY });
    }
  }
  add('.header-rule', 'Glas', 'sweep');
  add('.masthead .brand-mark', 'Logo', 'place');
  add('.masthead .brand-name', 'Wortmarke', 'align');
  add('.masthead nav', 'Navigation', 'place');
  add('.nav-cta', 'Kontakt', 'place');
  add('.studio-art', 'Ebenen', 'sweep');
  add('.hero .eyebrow', 'Rubrik', 'place');
  add('#headline', 'Überschrift', 'align');
  add('.intro', 'Beschreibung', 'write');
  add('.hero-actions', 'Aktionen', 'place');
  add('.design-scene', 'Vorschau', 'stretch');
  add('.benefits', 'Leistungen', 'sweep');
  add('.pricing', 'Pakete', 'sweep');
  add('.inquiry', 'Anfrage', 'sweep');
  if (tasks.length < 14) add('footer', 'Fußzeile', 'sweep');
  return tasks;
}

// Keep the tip on screen even when its target extends below the fold.
function onScreen(x: number, y: number): Point {
  return { x: Math.max(5, Math.min(innerWidth - 20, x)), y: Math.max(5, Math.min(innerHeight - 22, y)) };
}
function tip(point: Point) {
  return 'translate(' + (point.x - 4) + 'px, ' + (point.y - 4) + 'px)';
}

function animateTask({ task, start, end, lane }: Assignment<Task>) {
  const { element, box, gesture } = task;
  const duration = end - start;
  const align = gesture === 'align';
  const grab = align ? .18 : .19 + Math.random() * .11;
  const release = .72 + Math.random() * .12;
  const direction = Math.random() < .5 ? -1 : 1;
  let from = onScreen(box.left, task.centerY);
  let to = onScreen(box.right, task.centerY);
  let initial: Keyframe;
  let settled: Keyframe;
  if (gesture === 'place' || align) {
    to = align
      ? onScreen(box.right - 5, box.bottom - 3)
      : onScreen(box.left + Math.min(box.width * .78, 124), task.centerY);
    from = align ? onScreen(to.x - 5, to.y + 3) : onScreen(to.x + direction * (20 + Math.random() * 35), to.y + (Math.random() - .5) * 55);
    // Let the cursor fly in without moving the navigation's click targets.
    initial = element.matches('.masthead nav, .nav-cta') ? {} : { translate: (from.x - to.x) + 'px ' + (from.y - to.y) + 'px' };
    settled = { translate: '0 0' };
  } else {
    const reverse = gesture === 'sweep' && direction < 0;
    if (reverse) [from, to] = [to, from];
    if (gesture === 'stretch') {
      from = onScreen(box.left, box.top);
      to = onScreen(box.right, box.bottom);
      initial = { clipPath: 'inset(0 100% 100% 0)' };
    } else {
      initial = { clipPath: reverse ? 'inset(-12px -4px -12px 100%)' : 'inset(-12px 100% -12px -4px)' };
    }
    settled = { clipPath: 'inset(-40px)' };
  }
  const install = (target: Element, frames: Keyframe[], fill: FillMode) => {
    const animation = target.animate(frames, { delay: start, duration, easing: 'linear', fill });
    running.push(animation);
    return animation;
  };
  install(element, [
    { ...initial, opacity: align ? 1 : 0, offset: 0 },
    { ...initial, opacity: align ? 1 : 0, offset: grab },
    { opacity: 1, offset: grab + .12 },
    { ...settled, opacity: 1, offset: release },
    { ...settled, opacity: 1, offset: 1 }
  ], 'both');

  if (element.matches('#headline, .design-scene')) {
    const frame = frameTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
    Object.assign(frame.style, { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px' });
    overlay.append(frame);
    install(frame, [
      { opacity: 0 }, { opacity: 0, offset: grab }, { opacity: .8, offset: grab + .09 },
      { opacity: .8, offset: release }, { opacity: 0 }
    ], 'none');
  }

  const cursor = cursorTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
  cursor.querySelector('b')!.textContent = task.label;
  cursor.style.setProperty('--cursor-ink', inks[lane]);
  cursor.classList.toggle('label-left', Math.max(from.x, to.x) > innerWidth - 105);
  cursor.classList.toggle('label-above', Math.max(from.y, to.y) > innerHeight - 46);
  overlay.append(cursor);
  const approach = onScreen(from.x + direction * (38 + Math.random() * 65), from.y + (Math.random() - .5) * 108);
  install(cursor, [
    { visibility: 'visible', opacity: .65, transform: tip(approach), offset: 0, easing: ease },
    { visibility: 'visible', opacity: 1, transform: tip(from), offset: grab },
    { visibility: 'visible', opacity: 1, transform: tip(to), offset: release },
    { visibility: 'visible', opacity: 1, transform: tip(to), offset: .90 },
    { visibility: 'visible', opacity: .55, transform: tip(to), offset: 1 }
  ], 'none');
}

function buildPage() {
  finishBuild();
  if (reduced.matches || !Element.prototype.animate) return;
  const tasks = collectTasks();
  const schedule = scheduleBuild(tasks, tasks.filter(task => task.gesture === 'align'));
  if (!schedule.length) return;
  buildWidth = root.clientWidth;
  buildHeight = root.clientHeight;
  root.dataset.intro = 'playing';
  try { sessionStorage.setItem(root.dataset.introKey!, 'seen'); } catch { /* Optional storage. */ }
  for (const assignment of schedule) animateTask(assignment);
  // A common origin keeps handoffs exact, including on slower devices.
  const origin = document.timeline.currentTime;
  if (typeof origin === 'number') {
    for (const animation of running) animation.startTime = origin;
  }
  const batch = running;
  void Promise.allSettled(batch.map(animation => animation.finished)).then(() => {
    if (running === batch) finishBuild();
  });
}

function updateReplay() {
  replay.hidden = reduced.matches || !Element.prototype.animate;
}
updateReplay();
replay.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  buildPage();
});
function interrupt(event: Event) {
  if (!root.dataset.intro || (event.target instanceof Node && replay.contains(event.target))) return;
  finishBuild();
}
// Finish on click, after the browser has resolved the target of the gesture.
// Cancelling a transform on pointerdown could move a link before pointerup.
document.addEventListener('click', interrupt, true);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' || event.key === 'Tab') finishBuild();
});
window.addEventListener('scroll', () => {
  if (window.scrollY > 2 && root.dataset.intro) finishBuild();
  updateNavigation();
}, { passive: true });
window.addEventListener('wheel', interrupt, { passive: true });
window.addEventListener('touchmove', interrupt, { passive: true });
window.addEventListener('pagehide', finishBuild);
window.addEventListener('resize', () => {
  if (root.dataset.intro === 'playing' && (root.clientWidth !== buildWidth || root.clientHeight !== buildHeight)) finishBuild();
  updateNavigation();
});
reduced.addEventListener('change', () => { finishBuild(); updateReplay(); });

if (root.dataset.intro === 'armed') {
  // Measure the selection frames with the final typeface. The text is visible
  // throughout and Layout's timeout still releases the page on slow networks.
  void document.fonts.ready.then(() => {
    if (root.dataset.intro !== 'armed') return;
    if (window.scrollY > 0) finishBuild();
    else buildPage();
  });
}
