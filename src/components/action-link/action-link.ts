export function initActionLinks() {
  if (!navigator.clipboard?.writeText) return;

  // На узком экране и на сенсорных устройствах оставляем обычную ссылку.
  const desktop = window.matchMedia('(width > 36rem) and (hover: hover) and (pointer: fine)');

  document.querySelectorAll<HTMLAnchorElement>('.action-link').forEach((link) => {
    const text = link.textContent.trim();
    const tooltip = document.createElement('span');
    tooltip.className = 'action-link__tooltip';
    tooltip.setAttribute('role', 'status');

    let timer: number;

    function showTooltip(message: string) {
      if (!desktop.matches) return;

      window.clearTimeout(timer);
      tooltip.textContent = message;
      timer = window.setTimeout(() => {
        tooltip.textContent = '';
      }, 2000);
    }

    async function copy(event: MouseEvent) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();

      try {
        await navigator.clipboard.writeText(text);
        showTooltip('Скопировано!');
      } catch {
        showTooltip('Не удалось скопировать');
      }
    }

    function update() {
      link.classList.toggle('action-link--copy', desktop.matches);

      if (desktop.matches) {
        link.setAttribute('aria-label', `Скопировать ${text}`);
        link.append(tooltip);
        link.addEventListener('click', copy);
      } else {
        link.removeEventListener('click', copy);
        link.removeAttribute('aria-label');
        window.clearTimeout(timer);
        tooltip.textContent = '';
        tooltip.remove();
      }
    }

    update();
    desktop.addEventListener('change', update);
  });
}
