'use strict';
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const form=document.getElementById('contact-form');
let sdkPromise;
if(form) form.querySelector('button').disabled=false;
function loadEmailJS(){
  if(window.emailjs) return Promise.resolve(window.emailjs);
  if(!sdkPromise) sdkPromise=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.async=true;
    script.onload=()=>window.emailjs?resolve(window.emailjs):reject(new Error('SDK unavailable'));
    script.onerror=()=>{script.remove();reject(new Error('SDK unavailable'));};
    document.head.append(script);
  }).catch(error=>{sdkPromise=undefined;throw error;});
  return sdkPromise;
}
if(form) form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(form.elements.company.value.trim()) return;
  const button=form.querySelector('button');
  if(button.disabled) return;
  const status=document.getElementById('form-status');
  const label=button.textContent;
  button.disabled=true;
  button.textContent=form.dataset.sending;
  status.textContent='';
  status.classList.remove('error');
  try{
    const sdk=await loadEmailJS();
    await sdk.send('service_xquccbo','template_i17639d',{
      name:form.elements.name.value.trim(),
      email:form.elements.email.value.trim(),
      message:form.elements.message.value.trim(),
      time:new Date().toLocaleString()
    },{publicKey:'4umz6mKayCBeAa4X8'});
    form.reset();
    status.textContent=form.dataset.success;
  }catch{
    status.classList.add('error');
    status.textContent=form.dataset.error;
  }finally{
    button.disabled=false;
    button.textContent=label;
  }
});

// Gallery: native modal with accessible keyboard navigation and original link fallback.
const dialog = document.getElementById('photo-dialog');
const dialogImage = document.getElementById('dialog-image');
const photos = Array.from(document.querySelectorAll('.photo'));
if (dialog && dialogImage && typeof dialog.showModal === 'function') {
  let index = 0;
  let trigger = null;
  const caption = document.getElementById('dialog-caption');
  const render = next => {
    index = (next + photos.length) % photos.length;
    const link = photos[index];
    const image = link.querySelector('img');
    dialogImage.src = link.href;
    dialogImage.alt = image.alt;
    caption.textContent = image.alt;
  };
  photos.forEach((link, i) => link.addEventListener('click', event => {
    event.preventDefault();
    trigger = link;
    render(i);
    dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.dialog-prev').addEventListener('click', () => render(index - 1));
  dialog.querySelector('.dialog-next').addEventListener('click', () => render(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); render(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); render(index + 1); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    dialogImage.removeAttribute('src'); dialogImage.alt = ''; caption.textContent = '';
    if (trigger) trigger.focus();
  });
}
// Enhance visible sections only; never hide content pending JavaScript.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('reveal-in');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.18});
  document.querySelectorAll('.story-inner, .gallery-grid figure, .contact-inner, .follow').forEach(el => observer.observe(el));
}
