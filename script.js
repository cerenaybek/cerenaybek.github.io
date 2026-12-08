// Görseller belirtilen adlarla yüklenince otomatik olarak yerlerine gelir.
// Eksik ya da bozuk dosyalarda taslak alan korunur.
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#nav');
if(menu && nav){ menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));}); }
for (const slot of document.querySelectorAll('[data-image]')) {
  const img = new Image();
  img.alt=slot.dataset.alt || '';
  img.onload=()=>{slot.replaceChildren(img);slot.classList.add('loaded');};
  img.src=slot.dataset.image;
}
for (const slot of document.querySelectorAll('[data-logo]')) {
  const img=new Image();img.alt='';img.onload=()=>slot.replaceChildren(img);img.src=slot.dataset.logo;
}
for (const slot of document.querySelectorAll('[data-video]')) {
  const video=document.createElement('video');video.controls=true;video.preload='metadata';video.playsInline=true;
  video.addEventListener('loadedmetadata',()=>{slot.replaceChildren(video);slot.classList.add('loaded');},{once:true});video.src=slot.dataset.video;
}
// İLETİŞİM BİLGİLERİ: hazır olunca yalnızca tırnak içindeki boşluklara yazın.
const contacts={email:'',instagram:'',tiktok:''};
const contactArea=document.querySelector('#contact-links');
if(contactArea){for(const [key,label] of [['email','E-posta'],['instagram','Instagram'],['tiktok','TikTok']]){const value=contacts[key].trim();const el=document.createElement(value?'a':'span');if(value){el.href=key==='email'?'mailto:'+value:value;el.textContent=key==='email'?value:label;}else{el.className='pending';el.textContent=label+' — daha sonra eklenecek';}contactArea.append(el);}}
