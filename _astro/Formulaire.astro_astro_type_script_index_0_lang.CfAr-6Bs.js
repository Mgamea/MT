document.addEventListener(`submit`,e=>{let t=e.target;if(!t.dataset.courriel||!t.hasAttribute(`data-netlify`))return;e.preventDefault();let n=[...t.querySelectorAll(`.champ, [name=estimation]`)].filter(e=>e.value.trim()).map(e=>`${t.querySelector(`label[for="${e.id}"]`)?.textContent??`Estimation`}
${e.value}`).join(`

`),r=t.querySelector(`[data-etat]`);r.textContent=`${t.dataset.secours} ${t.dataset.courriel}`,r.hidden=!1,location.href=`mailto:${t.dataset.courriel}?subject=${encodeURIComponent(`MougaTech : ${t.querySelector(`[name=nom]`).value}`)}&body=${encodeURIComponent(n)}`});