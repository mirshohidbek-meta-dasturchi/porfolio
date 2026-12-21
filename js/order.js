document.querySelectorAll('form[data-api]').forEach(form=>form.addEventListener('submit',async e=>{e.preventDefault();
const msg=form.querySelector('.msg'),btn=form.querySelector('button.btn');
const say=(t,ok)=>{msg.textContent=t;msg.className='msg '+(ok?'ok':'bad');ok?Sound.success():Sound.error()};
if(!validate(form))return say('Belgilangan maydonlarni tekshiring.');
btn.disabled=true;msg.textContent='Yuborilmoqda...';
try{const res=await fetch(form.dataset.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const d=await res.json();
if(!res.ok)throw new Error(d.error);say(d.message,true);form.reset()}
catch(err){say(err instanceof Error&&err.message&&!/JSON|fetch/i.test(err.message)?err.message:'Server bilan aloqa yo‘q. Keyinroq urinib ko‘ring.')}
btn.disabled=false}));
