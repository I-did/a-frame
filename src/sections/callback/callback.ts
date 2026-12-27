import { initPhoneMask, normalizePhone } from './phone-mask';
import { validate } from './validation';

export function initCallback() {
  const form = document.querySelector<HTMLFormElement>('.callback__form');
  const fields = form?.querySelector('fieldset');
  const status = form?.querySelector('.callback__status');
  if (!form || !fields || !status) return;

  const phone = fields.querySelector<HTMLInputElement>('input[type="tel"]');
  const required = fields.querySelectorAll<HTMLInputElement>('input[required]');

  if (phone) initPhoneMask(phone);

  form.addEventListener('input', (event) => {
    status.textContent = '';
    const input = event.target;
    if (input instanceof HTMLInputElement && input.hasAttribute('aria-invalid')) validate(input);
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();

    if (phone) normalizePhone(phone);

    const [firstError] = Array.from(required).filter((input) => !validate(input));

    if (firstError) {
      firstError.focus({ preventScroll: true });
      firstError.closest('.field')?.scrollIntoView({ block: 'nearest' });
      return;
    }

    form.classList.add('loading');
    form.setAttribute('inert', '');

    await new Promise(resolve => setTimeout(resolve, 2000));

    form.reset();
    status.textContent = 'Ваша заявка успешно отправлена';
    status.scrollIntoView({ block: 'nearest' });
    form.classList.remove('loading');
    form.removeAttribute('inert');
  });

  form.noValidate = true;
  fields.disabled = false;
}
