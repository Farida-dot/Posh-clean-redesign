const menu=document.querySelector('.menu');
const nav=document.querySelector('.header nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.header nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

document.querySelector('#quoteForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(e.currentTarget);
  const msg=[
    "Hello Posh Clean Ghana, I'd like to request a cleaning quote.",
    "",
    `Name: ${d.get('name')||'-'}`,
    `Phone/WhatsApp: ${d.get('phone')||'-'}`,
    `Service: ${d.get('service')||'-'}`,
    `Location: ${d.get('location')||'-'}`,
    `Job details: ${d.get('details')||'-'}`
  ].join("\\n");
  window.open('https://wa.me/233246345093?text='+encodeURIComponent(msg),'_blank','noopener');
});

document.querySelector('#year').textContent=new Date().getFullYear();