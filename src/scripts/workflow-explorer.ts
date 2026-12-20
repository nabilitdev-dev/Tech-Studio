const explorer = document.querySelector<HTMLElement>('[data-workflow-explorer]')!;
const select = explorer.querySelector<HTMLSelectElement>('[data-workflow-select]');
const selectionStatus = explorer.querySelector<HTMLElement>('[data-flow-selection]')!;
const choices = [...explorer.querySelectorAll<HTMLButtonElement>('[data-workflow-choice]')];
const panels = new Map(
  [...explorer.querySelectorAll<HTMLElement>('[data-workflow-panel]')].map(panel => {
    const id = panel.dataset.workflowPanel!;
    return [id, setupPanel(panel)] as const;
  })
);

let selected = select?.value;

function showWorkflow(id: string) {
  const panel = panels.get(id);
  if (!select || !selected || !panel || id === selected) return;
  const previous = panels.get(selected)!;
  previous.reset();
  previous.element.hidden = true;
  panel.element.hidden = false;
  selected = id;
  select.value = id;
  selectionStatus.textContent = panel.title + ' ausgewählt.';
  for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.workflowChoice === id));
}

for (const choice of choices) choice.addEventListener('click', () => showWorkflow(choice.dataset.workflowChoice!));
select?.addEventListener('change', () => showWorkflow(select.value));
explorer.dataset.ready = '';

function setupPanel(element: HTMLElement) {
  const nodes = [...element.querySelectorAll<HTMLButtonElement>('[data-flow-node]')];
  const steps = [...element.querySelectorAll<HTMLElement>('[data-flow-step]')];
  const details = [...element.querySelectorAll<HTMLElement>('[data-flow-detail]')];
  const simulate = element.querySelector<HTMLButtonElement>('[data-flow-simulate]')!;
  const canvas = element.querySelector<HTMLElement>('.flow-canvas')!;
  const action = simulate.querySelector<HTMLElement>('[data-flow-action]')!;
  const status = element.querySelector<HTMLElement>('[data-flow-status]')!;
  const title = element.querySelector('h3')!.textContent!.trim();
  let timer: number | undefined;

  function showStep(index: number) {
    nodes.forEach((item, current) => item.setAttribute('aria-pressed', String(current === index)));
    details.forEach((detail, current) => { detail.hidden = index !== current; });
  }

  nodes.forEach((node, index) => {
    node.addEventListener('click', () => {
      if (timer !== undefined) reset('Simulation gestoppt.');
      showStep(index);
    });
  });

  function reset(message = 'Bereit zur Simulation') {
    window.clearTimeout(timer);
    timer = undefined;
    action.textContent = 'Workflow simulieren';
    status.textContent = message;
    for (const step of steps) delete step.dataset.state;
    for (const node of nodes) node.removeAttribute('aria-current');
  }

  function runStep(index: number) {
    const previous = steps[index - 1];
    if (previous) {
      previous.dataset.state = 'done';
      nodes[index - 1].removeAttribute('aria-current');
    }

    if (index === steps.length) {
      timer = undefined;
      action.textContent = 'Erneut simulieren';
      status.textContent = 'Simulation abgeschlossen.';
      return;
    }

    steps[index].dataset.state = 'active';
    showStep(index);
    nodes[index].setAttribute('aria-current', 'step');
    status.textContent = `Schritt ${index + 1} von ${steps.length} – ${nodes[index].textContent!.trim()}`;
    timer = window.setTimeout(() => runStep(index + 1), 800);
  }

  simulate.addEventListener('click', () => {
    if (timer !== undefined) {
      reset('Simulation gestoppt.');
      return;
    }
    reset();
    canvas.scrollIntoView({ block: 'nearest' });
    action.textContent = 'Simulation stoppen';
    runStep(0);
  });

  return { element, title, reset };
}
