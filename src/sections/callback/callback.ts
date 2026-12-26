function formatPhone(value: string) {
  const digits = value.replace(/[\s()-]/g, '');
  const parts = digits.match(/^(?:\+?7|8)?(\d{3})(\d{3})(\d{2})(\d{2})$/);
  if (!parts) return '';

  return `+7 (${parts[1]}) ${parts[2]}-${parts[3]}-${parts[4]}`;
}

function validate(input: HTMLInputElement) {
  const error = input.closest('.field')?.querySelector<HTMLElement>('.field__error');
  const value = input.type === 'tel' ? formatPhone(input.value) : input.value.trim();
  const valid = input.validity.valid && value !== '';

  if (error) error.hidden = valid;
  if (valid) {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  } else {
    input.setAttribute('aria-invalid', 'true');
    if (error) input.setAttribute('aria-describedby', error.id);
  }

  return valid;
}

export function initCallback() {
  const form = document.querySelector<HTMLFormElement>('.callback__form');
  const fields = form?.querySelector('fieldset');
  const status = form?.querySelector('.callback__status');
  if (!form || !fields || !status) return;

  const phone = fields.querySelector<HTMLInputElement>('input[type="tel"]');
  const required = fields.querySelectorAll<HTMLInputElement>('input[required]');

  // Форматируем готовый номер, чтобы не смещать курсор во время ввода.
  phone?.addEventListener('blur', () => {
    phone.value = formatPhone(phone.value) || phone.value;
  });

  form.addEventListener('input', (event) => {
    status.textContent = '';
    const input = event.target;
    if (input instanceof HTMLInputElement && input.hasAttribute('aria-invalid')) validate(input);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const [firstError] = Array.from(required).filter((input) => !validate(input));
    if (firstError) {
      firstError.focus({ preventScroll: true });
      firstError.closest('.field')?.scrollIntoView({ block: 'nearest' });
      return;
    }

    form.reset();
    status.textContent = 'Форма заполнена верно. Это демонстрация, заявка не отправлена.';
    status.scrollIntoView({ block: 'nearest' });
  });

  form.noValidate = true;
  fields.disabled = false;
}
