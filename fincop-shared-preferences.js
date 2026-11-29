(()=>{'use strict';
const KEY='fincopSystemSettingsV1', DEFAULT_ORG='Magarao Multi-Purpose Cooperative';
const symbols={PHP:'₱',USD:'$',EUR:'€',GBP:'£',JPY:'¥',AUD:'A$',SGD:'S$',CAD:'C$'};
let busy=false,oldCurrency='PHP';
function settings(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function currencyTransform(root,code){
  const target=symbols[code]||'₱';
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    const parent=n.parentElement;if(!parent||parent.closest('script,style,textarea,input,select,option,[contenteditable],.settings-panel'))return;
    if(parent.closest('.institution-title'))return;
    const current=n.nodeValue;
    const match=/((?:₱|PHP\s*|US\$|A\$|S\$|C\$|\$|€|£|¥)\s*)(-?[\d,]+(?:\.\d+)?)/g;
    if(!match.test(current))return;
    match.lastIndex=0;
    const updated=current.replace(match,(full,prefix,amount)=>{
      const symbol=prefix.trim();
      // Don't rewrite monetary values that were originally explicitly denominated in a different currency.
      if(!['₱','PHP',...Object.values(symbols)].includes(symbol))return full;
      if(symbol!=='₱'&&symbol!=='PHP'&&symbol!==(symbols[oldCurrency]||'₱'))return full;
      return target+amount;
    });
    if(updated!==current)n.nodeValue=updated;
  });
}
function apply(){
  if(busy)return;busy=true;
  try{
    const s=settings(),org=typeof s.cooperative==='string'&&s.cooperative.trim()?s.cooperative.trim():DEFAULT_ORG;
    document.querySelectorAll('.institution-title strong').forEach(el=>{if(el.textContent!==org)el.textContent=org; if(el.title!==org)el.title=org;});

    const year=/^\d{4}$/.test(String(s.year||''))?String(s.year):'2026';
    document.querySelectorAll('[data-financial-year]').forEach(el=>{const label='FINANCIAL YEAR '+year;if(el.textContent.trim()!==label)el.textContent=label});
    const code=Object.hasOwn(symbols,s.currency)?s.currency:'PHP';
    currencyTransform(document.body,code);
    oldCurrency=code;
  }finally{busy=false}
}
document.addEventListener('DOMContentLoaded',()=>{
  apply();
  let scheduled=false;
  const observer=new MutationObserver(()=>{if(busy||scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;apply()})});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
});
window.addEventListener('storage',e=>{if(!e.key||e.key===KEY)apply()});
window.addEventListener('fincop-settings-updated',apply);
})();
(()=>{
const key='fincopLastActivity';
const authenticated=()=>{try{return !!JSON.parse(sessionStorage.getItem('fincopDemoSession'))?.username}catch{return false}};
if(!authenticated()||window.fincopTimeoutInitialized)return;
window.fincopTimeoutInitialized=true;
if(!Number(sessionStorage.getItem(key)))sessionStorage.setItem(key,String(Date.now()));
const touch=()=>{if(authenticated())sessionStorage.setItem(key,String(Date.now()))};
for(const e of ['pointerdown','keydown','touchstart'])document.addEventListener(e,touch,{passive:true});
const timer=setInterval(()=>{
if(!authenticated()){clearInterval(timer);return;}
let p={};try{p=JSON.parse(localStorage.getItem('fincopSystemSettingsV1'))||{}}catch{}
const last=Number(sessionStorage.getItem(key));
if(!last){touch();return;}
if(Date.now()-last>=Number(p.timeout||30)*60000){
clearInterval(timer);
window.FCStore?.log('Automatic session logout','Authentication',null,null);
window.fincopDemoLogout?.();sessionStorage.removeItem('fincopDemoSession');sessionStorage.removeItem('fincoopLogin');sessionStorage.removeItem(key);location.replace('index.html');
}
},1000);
})();
