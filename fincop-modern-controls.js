/* FINCOP shared progressive enhancement: no changes to existing search/export handlers */
(()=>{'use strict';
const searchSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
const downloadSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M5 17v3h14v-3"/></svg>';
function init(){
 document.querySelectorAll('input').forEach(input=>{
  if(input.closest('.fc-search-shell')||input.type==='hidden')return;
  const hint=(input.getAttribute('placeholder')||'')+' '+(input.getAttribute('aria-label')||'');
  if(!/search|find records|find users/i.test(hint))return;
  const parent=input.parentNode;if(!parent)return;
  const wrap=document.createElement('span');wrap.className='fc-search-shell';
  const icon=document.createElement('span');icon.className='fc-search-icon';icon.innerHTML=searchSvg;
  parent.insertBefore(wrap,input);wrap.append(icon,input);
  const clear=document.createElement('button');clear.type='button';clear.className='fc-clear-search';clear.setAttribute('aria-label','Clear search');clear.textContent='×';wrap.append(clear);
  const sync=()=>wrap.classList.toggle('fc-has-text',Boolean(input.value));
  input.addEventListener('input',sync);clear.addEventListener('click',()=>{input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();sync()});sync();
 });
 // Only offer CSV for the financial-information export: it is the existing supported format.
 document.querySelectorAll('button').forEach(btn=>{
  if(btn.closest('.fc-export-wrap'))return;
  if(!/export/i.test(btn.textContent||''))return;
  if(btn.hasAttribute('onclick')&&/exportCSV\(\)/.test(btn.getAttribute('onclick')||'')){
   const wrap=document.createElement('span');wrap.className='fc-export-wrap';btn.parentNode.insertBefore(wrap,btn);wrap.append(btn);
   btn.classList.add('fc-export-trigger');btn.innerHTML=downloadSvg+'<span>Export CSV</span>';
  }else if(!btn.querySelector('svg')&&!btn.querySelector('img')){
   btn.insertAdjacentHTML('afterbegin',downloadSvg);
  }
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();