(function(){
window.showFinancialDetails=function(title,subtitle,fields){
 const previous=document.activeElement;
 const overlay=document.createElement('div');overlay.className='fincop-review-overlay fincop-details-overlay';
 const dialog=document.createElement('section');dialog.className='fincop-review-dialog';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','fincop-details-title');
 dialog.innerHTML='<div class="fincop-review-head"><div class="fincop-review-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/></svg></div><div><h2 class="fincop-review-title" id="fincop-details-title"></h2><p class="fincop-review-subtitle"></p></div><button type="button" class="fincop-review-close" aria-label="Close dialog">×</button></div><div class="fincop-review-info"></div><div class="fincop-review-actions"><button type="button" class="fincop-review-cancel">Close</button></div>';
 dialog.querySelector('h2').textContent=title;dialog.querySelector('p').textContent=subtitle;
 for(const [label,value] of fields){const row=document.createElement('div'),a=document.createElement('span'),b=document.createElement('strong');a.textContent=label;b.textContent=value;row.append(a,b);dialog.querySelector('.fincop-review-info').append(row);}
 function close(){overlay.remove();document.removeEventListener('keydown',key);previous?.focus();}
 function key(e){if(e.key==='Escape'){e.preventDefault();close();}if(e.key==='Tab'){e.preventDefault();const buttons=dialog.querySelectorAll('button');(document.activeElement===buttons[0]?buttons[1]:buttons[0]).focus();}}
 dialog.querySelectorAll('button').forEach(b=>b.addEventListener('click',close));overlay.addEventListener('click',e=>{if(e.target===overlay)close();});overlay.append(dialog);document.body.append(overlay);document.addEventListener('keydown',key);dialog.querySelector('button').focus();
};})();
