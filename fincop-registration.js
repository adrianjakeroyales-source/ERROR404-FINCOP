/* FINCOP registration request preview. Not a production authentication service. */
function openRegistration(){const el=document.getElementById('fincop-register');el.classList.add('is-open');document.getElementById('fincop-register-status').textContent='';document.getElementById('reg-name').focus()}
function closeRegistration(){document.getElementById('fincop-register').classList.remove('is-open')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('fincop-register')?.classList.contains('is-open'))closeRegistration()});
async function submitRegistration(event){
 event.preventDefault();
 const f=event.currentTarget, status=document.getElementById('fincop-register-status');
 const name=f.elements.name.value.trim(),email=f.elements.email.value.trim().toLowerCase(),username=f.elements.username.value.trim(),requestedRole=f.elements.role.value.trim();
 if(!requestedRole){status.textContent="Enter your role or position.";return}
 if(f.elements.password.value!==f.elements.confirm.value){status.textContent='Passwords do not match.';return}
 if(f.elements.password.value.length<10){status.textContent='Password must be at least 10 characters.';return}
 let requests=[];try{requests=JSON.parse(localStorage.getItem('fincopPendingRegistrationRequests')||'[]');if(!Array.isArray(requests))requests=[]}catch(_){requests=[]}
 if(requests.some(r=>r.email===email||r.username.toLowerCase()===username.toLowerCase())){status.textContent='A request with that email or username already exists in this browser.';return}
 try{await fincopDemoRegister({name,email,username},f.elements.password.value)}catch(err){status.textContent=err.message;return}
 requests.push({name,email,username,requestedRole,status:'pending',requestedAt:new Date().toISOString()});
 try{localStorage.setItem('fincopPendingRegistrationRequests',JSON.stringify(requests))}catch(_){status.textContent='Could not save the request in this browser.';return}
 f.reset();status.style.color='#087348';status.textContent='Request saved in this browser as Pending. An authorized reviewer must approve it before you can sign in on this browser.';
}
