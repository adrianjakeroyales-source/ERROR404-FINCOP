(function(){
'use strict';
const KEY='fincoop_research_workspace_v1';
const demo=[];
const n=x=>Number.isFinite(Number(x))?Number(x):0;
function get(){try{const x=JSON.parse(localStorage.getItem(KEY));return Array.isArray(x)?x.slice().filter(r=>r&&/^\d{4}-\d{2}$/.test(r.period)).sort((a,b)=>a.period.localeCompare(b.period)):demo}catch{return demo}}
function metrics(r){if(!r)return null;const revenue=n(r.revenue),expenses=n(r.expenses),assets=n(r.assets),liabilities=n(r.liabilities),equity=n(r.equity),currentAssets=n(r.currentAssets),currentLiabilities=n(r.currentLiabilities),net=revenue-expenses;
const div=(a,b)=>b?a/b:null;
return {quickRatio:r.inventory==null?null:div(currentAssets-n(r.inventory),currentLiabilities),revenue,expenses,assets,liabilities,equity,currentAssets,currentLiabilities,net,budget:n(r.budget),currentRatio:div(currentAssets,currentLiabilities),netMargin:div(net,revenue),returnOnAssets:div(net,r.averageAssets==null?assets:n(r.averageAssets)),returnOnEquity:div(net,equity),debtToEquity:div(liabilities,equity),debtRatio:div(liabilities,assets),assetTurnover:div(revenue,assets)};
}
function csv(rows,filename){const escape=x=>'"'+String(x??'').replace(/"/g,'""')+'"';const content=rows.map(row=>row.map(escape).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
window.FINCOPData={get,metrics,csv,key:KEY,subscribe(fn){window.addEventListener('storage',e=>{if(e.key===KEY)fn(get())});window.addEventListener('pageshow',()=>fn(get()))}};
})();