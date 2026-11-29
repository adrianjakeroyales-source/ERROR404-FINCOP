/* FINCOP local-browser account request review. NOT secure authentication or cross-device approval. */
(function(){
 'use strict';
 const key='fincopPendingRegistrationRequests',usersKey='fincoopUsers';
 const allowedRoles=['Manager','Accounting Staff'];
 let currentTab='pending';
 function read(){try{const x=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(x)?x:[]}catch{return []}}
 function save(rows){localStorage.setItem(key,JSON.stringify(rows))}
 function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
 function render(){const rows=read(),pending=rows.filter(r=>r.status==='pending');const count=document.getElementById('fincop-request-count'),list=document.getElementById('fincop-request-list');if(!list)return;count.textContent=pending.length+' Pending';list.replaceChildren();document.querySelectorAll('[data-request-tab]').forEach(b=>{const active=b.dataset.requestTab===currentTab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active))});const visible=rows.filter(r=>r.status===currentTab);if(!visible.length){list.append(node('div','request-empty',currentTab==='pending'?'No pending account requests.':'No rejected account requests.'));return}
 visible.forEach(r=>{const card=node('article','request-item'),info=node('div','request-info');info.append(node('div','request-name',r.name||'Unnamed applicant'),node('div','request-meta',(r.username||'')+' · '+(r.email||'')),node('div','request-meta','Requested position: '+(r.requestedRole||'Not specified')),node('div','request-meta','Requested: '+(r.requestedAt?new Date(r.requestedAt).toLocaleString():'Unknown')));card.append(info);const actions=node('div','request-actions');if(r.status==='pending'){
 const select=node('select');select.setAttribute('aria-label','Assign role to '+r.name);allowedRoles.forEach(role=>{const opt=node('option','',role);opt.value=role;select.append(opt)});const approve=node('button','request-approve','Approve');approve.type='button';approve.addEventListener('click',()=>review(r,'approved',select.value));const reject=node('button','request-reject','Reject');reject.type='button';reject.addEventListener('click',()=>review(r,'rejected',null));actions.append(select,approve,reject)
 }else{actions.append(node('span','request-status',r.status==='approved'?'Approved · '+(r.assignedRole||'Role assigned'):'Rejected'))}card.append(actions);list.append(card)})}
 function review(target,decision,role){if(window.fincopDemoRole?.()!=='Admin')return;const rows=read(),idx=rows.findIndex(r=>r.status==='pending'&&r.email===target.email&&r.username===target.username&&r.requestedAt===target.requestedAt);if(idx<0){render();return}if(!confirm((decision==='approved'?'Approve':'Reject')+' account request for '+target.name+'?'))return;
 if(decision==='approved'){
 let existing;try{existing=JSON.parse(localStorage.getItem(usersKey)||'[]');if(!Array.isArray(existing))existing=[]}catch{existing=[]}
 if(existing.some(u=>String(u.email).toLowerCase()===String(target.email).toLowerCase()||String(u.username).toLowerCase()===String(target.username).toLowerCase())){alert('An existing system user has this email or username. Resolve the duplicate before approving.');return}
 existing.push({name:target.name,email:target.email,username:target.username,role:allowedRoles.includes(role)?role:allowedRoles[0],status:'Active',position:target.requestedRole,source:'Approved registration'});
 try{localStorage.setItem(usersKey,JSON.stringify(existing))}catch{alert('Could not save the user record.');return}
 try{fincopDemoApprove(target,role)}catch(err){alert(err.message);return} rows[idx].assignedRole=role;
 }
 if(decision==='rejected')fincopDemoReject(target); rows[idx].status=decision;rows[idx].reviewedAt=new Date().toISOString();try{save(rows)}catch{alert('Could not save the review.');return}window.FCStore?.log(decision==='approved'?'Approve':'Reject','User Management',null,{username:target.username,role});render();if(typeof window.showUsers==='function')window.showUsers();
 }
 document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-request-tab]').forEach(b=>b.addEventListener('click',()=>{currentTab=b.dataset.requestTab==='rejected'?'rejected':'pending';render()}));render()});
 window.addEventListener('storage',e=>{if(e.key===key)render()});
})();
