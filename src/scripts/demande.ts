// Page du devis : choisit le service venu du lien (?service=…) et reprend la question transmise par l'assistant.
const zone = document.querySelector<HTMLElement>('#demande')!, message = zone.querySelector('textarea')!;
try { const m = sessionStorage.getItem('mt-message'); if (m) { message.value = m; sessionStorage.removeItem('mt-message'); } } catch {}
const code = new URLSearchParams(location.search).get('service');
const option = [...zone.querySelectorAll<HTMLOptionElement>('option[data-code]')].find((o) => o.dataset.code === code);
if (option) { option.selected = true; zone.scrollIntoView(); message.focus({ preventScroll: true }); }
