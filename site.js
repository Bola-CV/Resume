(()=>{
const root=new URL('.',document.currentScript.src).pathname;
const el=(t,txt,cls)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
const nav=document.getElementById('nav');
if(nav)for(const [t,h,c] of [['🏠 Home','','home'],['🎓 Certificates','courses/'],['Syndicate ID','id/'],['🎖️ Military service','military/'],['💬 WhatsApp','https://wa.me/201284725389'],['Email','mailto:Bolabahaaboshra@yahoo.com']]){
 const a=el('a',t,c);const ic={'Syndicate ID':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="2"/><path d="M5.5 16c.5-3 5.5-3 6 0M14 10h4.5M14 14h4.5"/></svg>','Email':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>'}[t];if(ic)a.insertAdjacentHTML('afterbegin',ic+' ');a.href=h.includes(':')?h:root+h;if(h&&location.pathname===root+h)a.setAttribute('aria-current','page');nav.append(a)}
const list=document.getElementById('certs');
if(!list)return;
const box=el('dialog'),x=el('button','Close ✕'),h=el('h3'),body=el('div');
box.append(x,h,body);document.body.append(box);
x.onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
fetch(root+'courses/courses.json?'+Date.now()).then(r=>r.json()).then(d=>{
 list.textContent='';
 for(const c of d.courses){
  const b=el('button','','course');b.type='button';
  b.append(el('strong',c.title),el('span',[c.provider,c.date].filter(Boolean).join(', ')));
  b.onclick=()=>{h.textContent=c.title;body.textContent='';
   if(c.image){const i=el('img');i.src=root+'courses/'+c.image;i.alt='Certificate: '+c.title;body.append(i)}else body.append(el('p','The certificate photo has not been added yet.'));
   box.showModal()};
  if(list.tagName==='UL'){const li=el('li');li.append(b);list.append(li)}else list.append(b);
 }
}).catch(()=>list.textContent='Could not load the certificates. Refresh the page.');
})();
