// Inline SVG icon system: no external icon CDN or runtime dependency.
const paths={
'folder-open':'<path d="M3 19V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v2M3 19l3-9h16l-3 9z"/>',
'file-spreadsheet':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8v6H8zM12 12v6M8 15h8"/>',
'receipt':'<path d="M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2zM9 9h6M9 13h6"/>',
'activity':'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
'plus':'<path d="M12 5v14M5 12h14"/>',
'download':'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
'chevron-left':'<path d="m15 18-6-6 6-6"/>',
'chevron-right':'<path d="m9 18 6-6-6-6"/>',
'layout-dashboard':'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
'wallet':'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18"/><path d="M16 15h2"/>',
'chart-no-axes-combined':'<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
'chart-column':'<path d="M4 20V11h4v9M10 20V4h4v16M16 20v-7h4v7M2 20h20"/>',
'file-chart-column':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 17v-4m4 4V11m4 6v-6"/>',
'clipboard-list':'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h6"/>',
'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
'settings':'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2 2-.06-.06A1.7 1.7 0 0 0 15.9 18.5a1.7 1.7 0 0 0-1.2 1.5V21h-3v-1a1.7 1.7 0 0 0-1.2-1.5 1.7 1.7 0 0 0-1.84.38l-.06.06-2-2 .06-.06A1.7 1.7 0 0 0 7 15a1.7 1.7 0 0 0-1.5-1.2H4.5v-3h1A1.7 1.7 0 0 0 7 9.6a1.7 1.7 0 0 0-.38-1.84l-.06-.06 2-2 .06.06A1.7 1.7 0 0 0 10.5 6a1.7 1.7 0 0 0 1.2-1.5v-1h3v1A1.7 1.7 0 0 0 15.9 6a1.7 1.7 0 0 0 1.84-.38l.06-.06 2 2-.06.06A1.7 1.7 0 0 0 19.4 9.6a1.7 1.7 0 0 0 1.5 1.2h1v3h-1a1.7 1.7 0 0 0-1.5 1.2z"/>',
'log-out':'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
'landmark':'<path d="M3 10h18M4 10v9m5-9v9m6-9v9m5-9v9M2 21h20M12 2 2 8h20z"/>',
'circle-dollar-sign':'<circle cx="12" cy="12" r="9"/><path d="M12 6v12m3-9c-1-2-6-2-6 0s6 2 6 5-5 3-6 1"/>',
'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8"/>',
'calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2"/>',
'bell':'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
'circle-help':'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 1c0 2-3 2-3 4M12 17h.01"/>'};
const icon=(name)=>`<svg class="nav-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths['file-text']}</svg>`;
const navNames={'Dashboard':'layout-dashboard','Financial Information':'folder-open','Financial Records':'folder-open','Financial Statements':'file-spreadsheet','Audit Trail':'clipboard-list','Financial Workspace':'clipboard-list','Expense Review':'receipt','Treasury Dashboard':'landmark','Financial Analysis':'chart-no-axes-combined','Performance Monitoring':'activity','Reports':'file-chart-column','Engagement Plan':'calendar-days','User Management':'users','Settings':'settings','Profile':'users'};
document.querySelectorAll('.sidebar nav a').forEach(a=>{const label=a.textContent.trim();if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',icon(navNames[label]||'file-text'));});
document.querySelectorAll('.sidebar .logout').forEach(a=>{if(!a.querySelector('svg')){a.textContent='Logout';a.insertAdjacentHTML('afterbegin',icon('log-out'));}});
document.querySelectorAll('.kpi .symbol').forEach((el,i)=>{el.innerHTML=icon(['wallet','landmark','chart-no-axes-combined','circle-dollar-sign'][i%4]);el.querySelector('svg').style.cssText='width:23px;height:23px';});

// Add consistent action icons without changing existing button dimensions.
for(const b of document.querySelectorAll('button')){if(b.querySelector('svg'))continue;const label=b.textContent.trim().replace(/^[＋+↓↑]+\s*/, '');const name=/^Add (?:Record|Financial Record|Monthly Record)$/i.test(label)?'plus':/^Export(?: CSV)?$/i.test(label)?'download':label==='Previous'?'chevron-left':label==='Next'?'chevron-right':null;if(!name)continue;b.textContent=label;const svg=document.createElement('span');svg.innerHTML=icon(name);const node=svg.firstElementChild;node.style.cssText='width:16px;height:16px;vertical-align:middle;margin-right:6px;color:inherit';b.prepend(node);}
