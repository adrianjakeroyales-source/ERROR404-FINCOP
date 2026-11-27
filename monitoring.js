export function enhanceMonitoring(el,s,n,go){
 const pos=(node,x,y,w,h)=>{Object.assign(node.style,{position:'absolute',left:x/s.w*100+'%',top:y/s.h*100+'%',width:w/s.w*100+'%',height:h/s.h*100+'%'});el.append(node);return node};
 // Preserve the original raster controls; transparent accessible hit areas only.
 const control=(label,x,y,w,h,fn)=>{const b=document.createElement('button');b.type='button';b.className='pm-hit';b.style.zIndex='5';b.style.cursor='pointer';b.setAttribute('aria-label',label);b.onclick=fn;return pos(b,x,y,w,h)};
 ['Trends','Comparisons','Key Indicators'].forEach((name,i)=>{const bounds=[[291,203,65,40],[356,203,99,40],[455,203,99,40]][i];const b=control(name,...bounds,()=>go(30+i));if(n===30+i)b.setAttribute('aria-current','page')});
 const period=document.createElement('select');period.setAttribute('aria-label','Reporting period');period.add(new Option('December 2025','December 2025'));Object.assign(period.style,{opacity:'0',zIndex:'5',cursor:'pointer'});pos(period,1395,142,119,28);
 const tooltip=document.createElement('div');tooltip.className='pm-tooltip';tooltip.hidden=true;el.append(tooltip);
 function hit(label,x,y,w,h){const b=document.createElement('button');b.type='button';b.className='pm-hit';b.setAttribute('aria-label',label);const show=()=>{tooltip.textContent=label;Object.assign(tooltip.style,{left:(x+w/2)/s.w*100+'%',top:y/s.h*100+'%'});tooltip.hidden=false};const hide=()=>tooltip.hidden=true;b.onmouseenter=show;b.onmouseleave=hide;b.onfocus=show;b.onblur=hide;b.onclick=show;b.onkeydown=e=>{if(e.key==='Escape')hide()};pos(b,x,y,w,h)}
 ['July','August','September','October','November','December'].forEach((m,i)=>hit(m+' 2025 — trend shown in chart; exact monthly values unavailable',280+i*109,335,109,190));
 ['October','November','December'].forEach((m,i)=>hit(m+' 2025 — income and expense comparison; exact values unavailable',1095+i*84,335,84,160));
 const rows=[['Net Income','₱860,000','₱800,000','On track'],['Net Profit Margin','21.6%','20.0%','On track'],['Current Ratio','2.35','2.00','On track'],['Expense Growth','9.1%','below 10%','On track'],['Receivables Collection','74.3%','80%','Needs attention']];
 rows.forEach((r,i)=>hit(`${r[0]}: ${r[1]} | Target: ${r[2]} | ${r[3]}`,305,669+i*49,1195,43));
}
