// Keep the public address shareable. Only this history entry remembers the entry point.
const bar = document.querySelector<HTMLElement>('[data-demo]')!;
const back = bar.querySelector<HTMLAnchorElement>('[data-back]')!;
const current = new URL(location.href);
const from = current.searchParams.get('von') ?? history.state?.from;
const filter = current.searchParams.get('stil') ?? history.state?.filter;
const anchor = '#beispiel-' + bar.dataset.demo;
if (from === 'branche' && bar.dataset.branch) {
  back.href = bar.dataset.branch + anchor;
  document.querySelectorAll<HTMLAnchorElement>('[data-request]').forEach(link => link.href = bar.dataset.inquiry!);
} else if (from === 'start') {
  back.href = bar.dataset.home + anchor;
} else {
  if (filter && bar.dataset.styles!.split('|').includes(filter)) back.search = '?stil=' + encodeURIComponent(filter);
  back.hash = anchor;
}
if (from || filter) {
  back.querySelector('span')!.textContent = 'Zurück';
  current.searchParams.delete('von');
  current.searchParams.delete('stil');
  history.replaceState({ ...history.state, from, filter }, '', current);
}

const toggle = document.querySelector<HTMLButtonElement>('.toggle')!;
const menu = document.getElementById('links')!;
toggle.hidden = false;
function setOpen(value: boolean) {
  toggle.setAttribute('aria-expanded', String(value));
}
toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target as Node)) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    toggle.focus();
  }
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget as Node) && event.relatedTarget !== toggle) setOpen(false);
});

// Each scene owns its controls, illustrations and descriptions.
for (const scene of document.querySelectorAll<HTMLElement>('[data-scene]')) {
  const options = [...scene.querySelectorAll<HTMLButtonElement>('button[data-option]')];
  for (const option of options) {
    option.addEventListener('click', () => {
      const value = option.dataset.option!;
      scene.dataset.scene = value;
      for (const item of options) item.setAttribute('aria-pressed', String(item === option));
      for (const panel of scene.querySelectorAll<HTMLElement>('[data-panel]')) {
        panel.hidden = value !== 'alle' && panel.dataset.panel !== value;
      }
    });
  }
}
export {};
