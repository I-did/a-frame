export function validate(input: HTMLInputElement) {
  const error = input.closest('.field')?.querySelector<HTMLElement>('.field__error');
  const valid = input.validity.valid && (input.type === 'tel'
    ? /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(input.value)
    : input.value.trim() !== '');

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
