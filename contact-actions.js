(()=>{
const lang=document.documentElement.lang;
const t=({en:['Copy email address','Copied','Select and copy the address'], 'zh-Hant':['複製電子郵件地址','已複製','請選取並複製地址'],tr:['E-posta adresini kopyala','Kopyalandı','Adresi seçip kopyalayın'],ar:['نسخ البريد الإلكتروني','تم النسخ','حدد العنوان وانسخه']})[lang]||['이메일 주소 복사','복사했습니다','주소를 선택해 복사해 주세요'];
const style=document.createElement('style');style.textContent='.contact-copy{font:inherit;cursor:pointer;border:1px solid #bdc8cd;background:#fff;color:#17333f;padding:9px 13px;border-radius:4px;line-height:1.5}.contact-copy:hover{background:#edf2f4}.contact-copy-status{display:block;font-size:13px;margin-top:6px;color:#355664}';document.head.append(style);
function addCopy(anchor,email){
 const button=document.createElement('button');button.type='button';button.className='contact-copy';button.textContent=t[0];button.setAttribute('aria-label',t[0]+' · '+email);button.dataset.copyEmail=email;
 const status=document.createElement('span');status.className='contact-copy-status';status.setAttribute('role','status');
 if(anchor.textContent.includes('@')){const address=document.createElement('span');address.textContent=email;anchor.replaceWith(address);address.after(document.createElement('br'),button,status);}else{anchor.replaceWith(button);button.after(status);}
 button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(email);status.textContent=t[1]+' · '+email;}catch{status.textContent=email+' — '+t[2];const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(status);selection.removeAllRanges();selection.addRange(range);}});
}
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{
 const email=a.getAttribute('href').slice(7).split('?')[0];
 if(a.textContent.includes('@')||a.closest('#contact'))addCopy(a,email);
 else a.setAttribute('href',(({'en':'index-en.html','zh-Hant':'index-zh-Hant.html',tr:'index-tr.html',ar:'index-ar.html'})[lang]||'index.html')+'#contact');
});
const contact=document.querySelector('#contact');if(contact){contact.querySelectorAll('a[href$="#contact"]').forEach(a=>{addCopy(a,a.textContent.includes('원더')?'kpride78@rexsteel.kr':'info@rexsteel.kr');});
 const p=Array.from(contact.querySelectorAll('p')).find(p=>p.textContent.includes('info@rexsteel.kr'));if(p&&!contact.querySelector('[data-copy-email="info@rexsteel.kr"]')){const a=document.createElement('a');a.textContent=t[0];p.after(a);addCopy(a,'info@rexsteel.kr');}
 const office=Array.from(contact.querySelectorAll('p')).find(p=>p.textContent.includes('055.800.8901'));if(office){office.innerHTML=office.innerHTML.replace('055.800.8901','<a href="tel:+82558008901">+82-55-800-8901</a>');}
}
})();