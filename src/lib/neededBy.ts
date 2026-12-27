// Keeps the "Needed by" date from being in the past. The limit is set in the browser, so
// "today" is the customer's day, not the day the site was built. Some phones let you pick
// an earlier date anyway, so it's checked again when the customer sends.
export function guardNeededBy(form: HTMLFormElement) {
  const input = form.querySelector<HTMLInputElement>('[name="needed"]');
  const error = form.querySelector<HTMLElement>('[data-needed-error]');

  function today() {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  // True if the date is fine or left blank; otherwise shows the error.
  function check() {
    if (!input) return true;
    input.min = today();
    const ok = !input.value || input.value >= input.min;
    if (error) error.hidden = ok;
    if (ok) input.removeAttribute('aria-invalid');
    else input.setAttribute('aria-invalid', 'true');
    return ok;
  }

  if (input) input.min = today();
  // On change, not on input: a year being typed passes through past dates on the way.
  input?.addEventListener('change', check);

  return { check, focus: () => input?.focus() };
}
