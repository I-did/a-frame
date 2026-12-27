const groupSelector = '[data-accordion-group]';
const buttonSelector = '.accordion__title';
const ariaExpandedAttr = 'aria-expanded';

export function initAccordion(context: HTMLElement | null = document.body) {
  if (!context) return;

  const buttons = context.querySelectorAll<HTMLButtonElement>(`${buttonSelector}:disabled`);

  for (const button of buttons) {
    const group = button.closest(groupSelector);
    if (!group || !context.contains(group)) continue;

    button.setAttribute(ariaExpandedAttr, 'false');
    button.disabled = false;
  }

  context.addEventListener('click', handleAccordionClick);
}

function handleAccordionClick(this: HTMLElement, event: MouseEvent) {
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest<HTMLButtonElement>(buttonSelector);
  const group = button?.closest(groupSelector);
  if (!button || !group || !this.contains(group)) return;

  const opened = group.querySelector(`${buttonSelector}[${ariaExpandedAttr}="true"]`);
  opened?.setAttribute(ariaExpandedAttr, 'false');

  if (opened !== button) button.setAttribute(ariaExpandedAttr, 'true');
}
