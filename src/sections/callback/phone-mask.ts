const phoneMask = '+7 (___) ___-__-__';
const slots = Array.from(phoneMask.matchAll(/_/g), (match) => match.index);

function phoneDigits(value: string) {
  const digits = value.replace(/\D/g, '');
  if (value.trimStart().startsWith('+7') || (/^[78]/.test(digits) && digits.length === 11)) {
    return digits.slice(1);
  }
  return digits;
}

function formatPhone(digits: string) {
  if (!digits) return '';
  let index = 0;
  return phoneMask.replace(/_/g, () => digits[index++] ?? '_');
}

export function normalizePhone(phone: HTMLInputElement) {
  const digits = phoneDigits(phone.value);
  if (digits.length > slots.length) return;
  const formatted = formatPhone(digits);
  if (phone.value !== formatted) phone.value = formatted;
}

export function initPhoneMask(phone: HTMLInputElement) {
  // Позиции редактирования считаем в цифрах, без кода страны и разделителей.
  function digitIndex(position: number) {
    return slots.filter((slot) => slot < position).length;
  }

  function moveCaret(index: number) {
    const position = phone.value ? (slots[index] ?? phoneMask.length) : 0;
    phone.setSelectionRange(position, position);
  }

  function alignCaret() {
    if (phone.selectionStart !== phone.selectionEnd) return;
    const index = digitIndex(phone.selectionStart ?? 0);
    moveCaret(Math.min(index, phoneDigits(phone.value).length));
  }

  normalizePhone(phone);
  phone.addEventListener('focus', () => normalizePhone(phone));
  phone.addEventListener('click', alignCaret);
  phone.addEventListener('change', () => normalizePhone(phone));

  // Сохраняем выделение до нативного ввода, в том числе при вставке и вырезании.
  let edit: { value: string; start: number; end: number } | undefined;

  phone.addEventListener('beforeinput', () => {
    edit = {
      value: phone.value,
      start: phone.selectionStart ?? 0,
      end: phone.selectionEnd ?? 0,
    };
  });

  phone.addEventListener('input', (event) => {
    const previous = edit;
    edit = undefined;
    const type = event instanceof InputEvent ? event.inputType : '';

    // Автозаполнение может заменить всё значение без beforeinput.
    const inserting = type === 'insertText' || type === 'insertFromPaste';
    const deleting = type === 'deleteContentBackward' || type === 'deleteContentForward' || type === 'deleteByCut';
    if (!previous || (!inserting && !deleting)) {
      normalizePhone(phone);
      return;
    }

    const { value, start, end } = previous;
    const digits = phoneDigits(value);
    let from = Math.min(digitIndex(start), digits.length);
    let to = Math.min(digitIndex(end), digits.length);
    let inserted = '';

    if (deleting) {
      if (start === end) {
        if (type === 'deleteContentBackward') from = Math.max(0, from - 1);
        else to++;
      }
    } else {
      const text = phone.value.slice(start, phone.value.length - (value.length - end));
      inserted = phoneDigits(text);
      if (!inserted || inserted.length > slots.length || /^\s*\+(?!7)/.test(text)) {
        phone.value = value;
        phone.setSelectionRange(start, end);
        return;
      }

      if (from === slots.length && inserted.length === 1 && /^[78]/.test(digits)) {
        // Полный номер с префиксом 7 или 8 набрали по одной цифре.
        inserted = digits.slice(1) + inserted;
      }
      if (inserted.length === slots.length) {
        from = 0;
        to = digits.length;
      } else if (from === to && digits.length === slots.length) {
        to = from + inserted.length;
      }
    }

    const available = slots.length - from - digits.slice(to).length;
    inserted = inserted.slice(0, available);
    const next = digits.slice(0, from) + inserted + digits.slice(to);
    phone.value = formatPhone(next);
    moveCaret(Math.min(from + inserted.length, slots.length));
  });
}
