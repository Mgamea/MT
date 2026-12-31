// Netlify retire data-netlify quand il prend le formulaire en charge. Si l'attribut est encore là, le message part par courriel : aucune demande ne se perd.
document.addEventListener('submit', (e) => {
  const f = e.target as HTMLFormElement;
  if (!f.dataset.courriel || !f.hasAttribute('data-netlify')) return;
  e.preventDefault();
  const champs = [...f.querySelectorAll<HTMLInputElement>('.champ, [name=estimation]')].filter((c) => c.value.trim());
  const corps = champs.map((c) => `${f.querySelector(`label[for="${c.id}"]`)?.textContent ?? 'Estimation'}\n${c.value}`).join('\n\n');
  const etat = f.querySelector<HTMLElement>('[data-etat]')!;
  etat.textContent = `${f.dataset.secours} ${f.dataset.courriel}`; etat.hidden = false;
  location.href = `mailto:${f.dataset.courriel}?subject=${encodeURIComponent(`MougaTech : ${f.querySelector<HTMLInputElement>('[name=nom]')!.value}`)}&body=${encodeURIComponent(corps)}`;
});
