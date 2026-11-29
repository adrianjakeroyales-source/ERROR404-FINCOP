// Progressive enhancements shared by the existing Vite multi-page app.
(()=>{
 const toggle=document.querySelector('.mobile-nav-toggle');
 const sidebar=document.querySelector('.sidebar');
 // Keep the independently scrolling desktop sidebar in place across page navigation.
 if(sidebar){
  const key='fincop.sidebar.scroll.v1';
  const desktop=()=>getComputedStyle(sidebar).position==='fixed' && sidebar.clientHeight>0;
  let saved=null;
  try{if(sessionStorage.getItem("fincop.sidebar.resetOnLogin")==="yes"){saved=0;sessionStorage.removeItem("fincop.sidebar.resetOnLogin");sessionStorage.removeItem(key);}else{const value=sessionStorage.getItem(key);if(value!==null)saved=Math.max(0,Number(value)||0);}}catch(e){}
  const restore=()=>{if(saved!==null&&desktop())sidebar.scrollTop=saved;};
  const save=()=>{if(desktop()){try{if(sessionStorage.getItem("fincoopLogin")==="yes")sessionStorage.setItem(key,String(sidebar.scrollTop));else sessionStorage.removeItem(key);}catch(e){}}};
  restore();
  if(document.readyState==='complete')restore();else window.addEventListener('load',restore,{once:true});
  sidebar.addEventListener('scroll',save,{passive:true});
  sidebar.addEventListener('click',e=>{if(e.target.closest('a'))save();},true);
  window.addEventListener('pagehide',save);
 }

 if(toggle&&sidebar){toggle.addEventListener('click',()=>{const opened=sidebar.classList.toggle('ux-open');toggle.setAttribute('aria-expanded',String(opened));toggle.textContent=opened?'✕  Close menu':'☰  Menu';});}
 document.querySelectorAll('.modal-bg').forEach(modal=>{modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('show');}});});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.modal-bg.show').forEach(m=>m.classList.remove('show'));}});
 document.querySelectorAll('form').forEach(form=>{form.addEventListener('invalid',e=>{e.target.setAttribute('aria-invalid','true');},true);form.addEventListener('input',e=>{if(e.target.checkValidity?.())e.target.removeAttribute('aria-invalid');});});
})();
