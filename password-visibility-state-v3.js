(()=>{'use strict';
const eye='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const hidden='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9 5.5A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6 6.5A17 17 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"/></svg>';
for(const input of document.querySelectorAll('input[type="password"]')){
 const wrap=document.createElement('div');wrap.className='fc-password-wrap';input.before(wrap);wrap.append(input);
 const btn=document.createElement('button');btn.type='button';btn.className='fc-password-toggle';btn.setAttribute('aria-controls',input.id);wrap.append(btn);
 function render(show){input.type=show?'text':'password';btn.innerHTML=show?eye:hidden;btn.dataset.visibility=show?"visible":"hidden";btn.setAttribute('aria-label',show?'Hide password':'Show password');btn.setAttribute('aria-pressed',String(show));}
 render(false);btn.addEventListener('click',()=>render(input.type==='password'));input.form?.addEventListener('reset',()=>render(false));
}
})();
