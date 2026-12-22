// The filter travels with the gallery URL, including browser history and return links.
const gallery = document.querySelector<HTMLElement>('#design-galerie');
if (gallery) {
  const filters = gallery.querySelector<HTMLElement>('[data-design-filters]')!;
  const buttons = [...filters.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...gallery.querySelectorAll<HTMLElement>('[data-design-card]')];
  function filterBy(requested: string | null) {
    const filter = buttons.find(button => button.dataset.filter === requested)?.dataset.filter ?? 'Alle';
    for (const card of cards) {
      card.hidden = filter !== 'Alle' && !card.dataset.style!.split('|').includes(filter);
      const link = card.querySelector<HTMLAnchorElement>('[data-design-open]')!;
      link.search = filter === 'Alle' ? '' : '?stil=' + encodeURIComponent(filter);
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    const total = cards.filter(card => !card.hidden).length;
    gallery!.querySelector('[data-design-count]')!.textContent = total + (total === 1 ? ' Beispiel' : ' Beispiele');
  }
  filters.hidden = false;
  filterBy(new URL(location.href).searchParams.get('stil'));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter!;
      const url = new URL(location.href);
      url.hash = '';
      if (filter === 'Alle') url.searchParams.delete('stil');
      else url.searchParams.set('stil', filter);
      history.replaceState(history.state, '', url);
      filterBy(filter);
    });
  }
}
