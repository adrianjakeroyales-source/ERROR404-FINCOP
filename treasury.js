export function enhanceTreasury(el,s,go){
 const place=(node,x,y,w,h)=>{Object.assign(node.style,{position:'absolute',left:x/s.w*100+'%',top:y/s.h*100+'%',width:w/s.w*100+'%',height:h/s.h*100+'%',zIndex:'6'});el.append(node);return node};
 const period=document.createElement('select');period.setAttribute('aria-label','Reporting period');period.add(new Option('December 2025','2025-12'));Object.assign(period.style,{opacity:'0',cursor:'pointer'});place(period,1395,140,120,30);
 const tip=document.createElement('div');tip.className='treasury-tooltip';tip.hidden=true;el.append(tip);
 function hit(label,x,y,w,h,dest){const b=document.createElement('button');b.type='button';b.className='treasury-hit';b.setAttribute('aria-label',label);const show=()=>{tip.textContent=label;tip.style.left=(x+w/2)/s.w*100+'%';tip.style.top=y/s.h*100+'%';tip.hidden=false};const hide=()=>tip.hidden=true;b.onmouseenter=show;b.onmouseleave=hide;b.onfocus=show;b.onblur=hide;b.onclick=()=>dest?go(dest):show();b.onkeydown=e=>{if(e.key==='Escape')hide()};place(b,x,y,w,h)}
 const cards=[['Cash on Hand: ₱1,280,000 (+4.2%)',9],['Bank Balance: ₱1,970,000 (+5.2%)',9],['Total Receivables: ₱2,180,000 (+6.2%)',16],['Total Payables: ₱1,250,000 (+7.2%)',12],['Available Funds: ₱2,000,000 (+8.2%)',0],['Net Cash Flow: ₱270,000 (+9.2%)',0]];
 cards.forEach(([label,dest],i)=>hit(label,289+i*207.5,204,194,154,dest));
 hit('Cash inflow versus outflow — exact monthly values unavailable',309,449,565,156,0);
 hit('Bank balance trend — exact monthly values unavailable',933,449,565,156,0);
 const pay=[['Supplier invoice','Dec 28, 2025','₱210,000'],['Loan installment','Jan 05, 2026','₱175,000'],['Utilities','Jan 08, 2026','₱100,000']];
 const rec=[['Member loan payments','Dec 29, 2025','₱260,000'],['Retail partners','Jan 03, 2026','₱230,000'],['Service accounts','Jan 10, 2026','₱180,000']];
 for(const [rows,x] of [[pay,309],[rec,933]])rows.forEach(([name,date,amount],i)=>hit(`${name} | Due ${date} | ${amount}`,x,714+i*54,565,53,0));
 hit('Upcoming payables: ₱485,000',811,670,70,27,12);hit('Upcoming receivables: ₱670,000',1436,670,70,27,16);
}
