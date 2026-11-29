/* FINCOP role-based browser-only prototype. NOT secure production authentication. */
(function(){
"use strict";
const KEY="fincopDemoCredentials", USERS="fincoopUsers", SESSION="fincopDemoSession";
const roles=["Manager","Accounting Staff"];
const enc=new TextEncoder();
async function derive(password,salt){
 const key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]);
 const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:Uint8Array.from(salt),iterations:150000,hash:"SHA-256"},key,256);
 return Array.from(new Uint8Array(bits),x=>x.toString(16).padStart(2,"0")).join("");
}
function read(key){try{const a=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(a)?a:[]}catch{return []}}
async function seedDemoAccounts(){
 if(!crypto.subtle)return;
 const entries=[{username:"admin",email:"admin@local.invalid",role:"Admin",password:"admin123"}];
 const legacy=x=>['manager','accounting'].includes(x.username)&& (x.demo===true||['manager@demo.invalid','accounting@demo.invalid'].includes(x.email));
 localStorage.setItem(KEY,JSON.stringify(read(KEY).filter(x=>!legacy(x))));
 const users=read(USERS).filter(x=>!legacy(x));
 if(!users.some(x=>x.username==='admin'))users.push({name:'Administrator',username:'admin',email:'admin@local.invalid',role:'Admin',status:'Active'});
 localStorage.setItem(USERS,JSON.stringify(users));
 const rows=read(KEY);let changed=false;
 for(const item of entries){
  const existing=rows.find(x=>x.username===item.username||x.email===item.email);
  if(existing && !existing.demo)continue;
  if(existing)continue;
  const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
  const hash=await derive(item.password,salt);
  if(existing){Object.assign(existing,{role:item.role,salt,hash,approved:true,demo:true,demoPasswordVersion:2});}
  else rows.push({username:item.username,email:item.email,role:item.role,salt,hash,approved:true,demo:true,demoPasswordVersion:2});
  changed=true;
 }
 if(changed)localStorage.setItem(KEY,JSON.stringify(rows));
}
const demoReady=seedDemoAccounts().catch(err=>console.warn("Demo account setup failed",err));

window.fincopDemoRegister=async function(req, password){
 if(!crypto.subtle){throw Error("Run FINCOP on localhost or HTTPS to use demo accounts.")}
 const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
 const hash=await derive(password,salt);
 const rows=read(KEY);
 if(rows.some(x=>x.email===req.email||x.username===req.username))throw Error("An account with this email or username exists.");
 rows.push({email:req.email,username:req.username,salt,hash,approved:false,role:null});
 localStorage.setItem(KEY,JSON.stringify(rows));
};
window.fincopDemoApprove=function(req,role){
 if(!roles.includes(role))throw Error("Choose Manager or Accounting Staff.");
 const rows=read(KEY),item=rows.find(x=>x.email===req.email&&x.username===req.username);
 if(!item)throw Error("No matching demo credentials. Applicant must register again in this browser.");
 item.approved=true;item.role=role;localStorage.setItem(KEY,JSON.stringify(rows));
};
window.fincopDemoReject=function(req){
 localStorage.setItem(KEY,JSON.stringify(read(KEY).filter(x=>x.email!==req.email||x.username!==req.username)));
};
window.fincopDemoLogin=async function(event){
 event.preventDefault();
 await demoReady;
 const user=document.getElementById("username").value.trim().toLowerCase();
 const password=document.getElementById("password").value;
 const item=read(KEY).find(x=>x.email.toLowerCase()===user||x.username.toLowerCase()===user);
 if(!item){alert("Account not found.");return}
 if(!item.approved){alert("Your account is awaiting approval.");return}
 if(await derive(password,item.salt)!==item.hash){alert("Incorrect password.");return}
 const systemUsers=read("fincoopUsers");
 const systemUser=systemUsers.find(x=>String(x.username||'').toLowerCase()===item.username.toLowerCase());
 if(systemUser && systemUser.status!=='Active'){alert('Your account is inactive.');return}
 if(!systemUser){alert('Account is unavailable.');return}
 const displayName=(systemUser&&systemUser.name)|| item.username;
 sessionStorage.setItem(SESSION,JSON.stringify({username:item.username,role:systemUser.role,name:displayName}));
 sessionStorage.setItem("fincoopLogin","yes");
 sessionStorage.setItem("fincopLastActivity",String(Date.now()));
 sessionStorage.removeItem("fincop.sidebar.scroll.v1");
 sessionStorage.setItem("fincop.sidebar.resetOnLogin","yes");
 window.FCStore?.log("Login", "Session", null, {username:item.username,role:item.role});
 location.href="dashboard.html";
};
window.fincopDemoRole=function(){try{return JSON.parse(sessionStorage.getItem(SESSION)||"null")?.role||null}catch{return null}};
window.fincopDemoLogout=function(){sessionStorage.removeItem(SESSION);sessionStorage.removeItem("fincopLastActivity");sessionStorage.removeItem("fincoopLogin");sessionStorage.removeItem("fincop.sidebar.scroll.v1")};
function updateHeaderProfile(){
 let session=null;
 try{session=JSON.parse(sessionStorage.getItem(SESSION)||'null')}catch{}
 if(!session||!session.username)return;
 const users=read('fincoopUsers');
 const matching=users.find(x=>String(x.username||'').toLowerCase()===String(session.username).toLowerCase());
 const name=(matching&&matching.name)||session.name||session.username;
 const role=(matching&&matching.role)||session.role||'User';
 const initials=String(name).trim().split(/\s+/).map(x=>x[0]||'').filter(Boolean);
 const avatar=(initials.length>1?initials[0]+initials[initials.length-1]:String(name).slice(0,2)).toUpperCase();
 document.querySelectorAll('.user-menu').forEach(menu=>{
  const a=menu.querySelector('.avatar'), b=menu.querySelector('b'), small=menu.querySelector('small');
  if(a)a.textContent=avatar;
  if(b)b.textContent=name;
  if(small)small.textContent=role+' ▾';
 });
}
document.addEventListener("DOMContentLoaded",()=>{
 updateHeaderProfile();

});
})();
