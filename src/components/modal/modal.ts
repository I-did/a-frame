export class Modal {
  protected readonly element: HTMLElement;
  private previousFocus: Element | null = null;
  private background: HTMLElement[] = [];

  constructor(element: HTMLElement) {
    this.element = element;

    element.addEventListener('click', (event) => {
      const target = event.target;
      if (target === element || (target instanceof Element && target.closest('[data-modal-close]'))) {
        this.close();
      }
    });

    element.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.close();
      if (event.key === 'Tab') this.keepFocus(event);
    });
  }

  open() {
    if (!this.element.hidden) return;

    // Программный клик по карточке не должен уводить пользователя с карты.
    this.previousFocus = document.activeElement;
    this.element.hidden = false;
    this.element.querySelector('.modal-content')?.scrollTo(0, 0);

    // Окно лежит прямо в body. При закрытии восстановим только то, что отключили сами.
    for (const sibling of document.body.children) {
      if (sibling instanceof HTMLElement && sibling !== this.element && !sibling.inert) {
        sibling.inert = true;
        this.background.push(sibling);
      }
    }

    const closeButton = this.element.querySelector<HTMLElement>('.modal-close');
    (closeButton ?? this.element).focus({ preventScroll: true });
  }

  close() {
    if (this.element.hidden) return;

    this.element.hidden = true;
    for (const sibling of this.background) sibling.inert = false;
    this.background = [];
    if (this.previousFocus instanceof HTMLElement || this.previousFocus instanceof SVGElement) {
      this.previousFocus.focus({ preventScroll: true });
    }
    this.previousFocus = null;
  }

  private keepFocus(event: KeyboardEvent) {
    const controls = this.element.querySelectorAll<HTMLElement>('a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex="0"]');
    const first = controls[0] ?? this.element;
    const last = controls[controls.length - 1] ?? this.element;

    if (event.target === this.element || event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
}
