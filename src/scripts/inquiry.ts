const form = document.querySelector<HTMLFormElement>('#inquiry-form');
if (form) {
  const packageInput = form.querySelector<HTMLSelectElement>('[name=paket]')!;
  const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const section = form.closest('section')!;
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-package]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      status.textContent = '';
      packageInput.value = link.dataset.package!;
      if (location.hash !== '#kontakt') location.hash = 'kontakt';
      else section.scrollIntoView();
      form.querySelector<HTMLInputElement>('[name=name]')!.focus({preventScroll:true});
    });
  }
  for (const link of document.querySelectorAll('[data-open-inquiry]')) {
    link.addEventListener('click', () => { packageInput.value = ''; status.textContent = ''; });
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Deine Anfrage wird gesendet …';
    try {
      const response = await fetch(form.action, {method:'POST', headers:{Accept:'application/json'}, body:new FormData(form)});
      const result = await response.json();
      status.textContent = result.message;
      if (response.ok && result.ok) {
        form.reset();
        packageInput.value = '';
      }
    } catch {
      status.textContent = 'Der Versand konnte nicht bestätigt werden. Bitte versuche es noch einmal.';
    } finally {
      submit.disabled = false;
      form.removeAttribute('aria-busy');
      status.focus({preventScroll:true});
    }
  });
}

