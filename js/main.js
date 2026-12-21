(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches;
const L=[['index.html#home','Bosh sahifa'],['index.html#about','Men haqimda'],['index.html#projects','Loyihalarim'],['index.html#vercel','Vercel loyihalarim'],['index.html#netlify','Netlify loyihalarim'],['index.html#services','Xizmatlarim'],['order.html','Buyurtma berish'],['register.html','Ro‘yxatdan o‘tish'],['contact.html','Aloqa']];
const links=L.map(([h,t],i)=>`<a href="${h}" style="--i:${i}">${t}</a>`).join('');
$('#nav').innerHTML=`<a class="logo" href="index.html#home">MIRSHOHIDBEK</a><nav>${links}</nav><button id="snd"></button><input id="vol" type="range" min="0" max="1" step=".1" aria-label="Ovoz balandligi"><button id="burger" aria-label="Menyu" aria-expanded="false">☰</button><div id="bar"></div>`;
$('#foot').innerHTML=`<b class="logo">MIRSHOHIDBEK</b><p>Creative Developer Portfolio</p><div class="row">${links}</div><p><a href="tel:+998978390706">+998 97 839 07 06</a> <a href="https://t.me/alpha_a27">Telegram @alpha_a27</a> <a href="https://instagram.com/mirshohidbek">Instagram @mirshohidbek</a></p><p><a href="index.html?intro=1">Introni qayta ko‘rish</a></p><p>© ${new Date().getFullYear()} Mirshohidbek</p><button id="top" aria-label="Yuqoriga">↑</button>`;
const sb=$('#snd'),label=()=>sb.textContent='SOUND '+(Sound.on?'ON':'OFF');label();
sb.onclick=()=>{Sound.toggle();label();Sound.click()};$('#vol').value=Sound.vol;$('#vol').oninput=e=>Sound.setVol(e.target.value);
const bg=$('#burger');bg.onclick=()=>bg.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
document.addEventListener('click',e=>{const el=e.target.closest('a,button');if(!el||el.id==='start'||el.id==='snd')return;Sound.click();
if(el.closest('#nav nav')){$('#nav').classList.remove('open')}
if(el.tagName!=='A'||el.target||e.ctrlKey||e.metaKey)return;const u=new URL(el.href);
if(u.origin!==location.origin||!/(\.html|\/)$/.test(u.pathname))return;
const norm=p=>p.replace(/index\.html$/,'');if(norm(u.pathname)===norm(location.pathname)&&u.hash){e.preventDefault();Sound.whoosh();history.pushState(0,'',u.hash);$(u.hash)?.scrollIntoView({behavior:'smooth'});return}
e.preventDefault();Sound.whoosh();document.body.classList.add('leave');setTimeout(()=>location.href=el.href,350)});
addEventListener('pageshow',()=>document.body.classList.remove('leave'));
function scroll(){const m=document.documentElement.scrollHeight-innerHeight;$('#bar').style.width=(m?scrollY/m*100:0)+'%';$('#nav').classList.toggle('small',scrollY>40);$('#top').classList.toggle('show',scrollY>500);
const page=location.pathname.split('/').pop()||'index.html';let cur='home';$$('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
$$('#nav nav a').forEach(a=>{const h=a.getAttribute('href');a.classList.toggle('active',h===page||h===page+'#'+cur)})}
addEventListener('scroll',scroll,{passive:true});scroll();
const counts=()=>{const p=window.PROJECTS,shop=p.filter(x=>x.shop).length;return{all:p.length,sites:p.length,shop,other:p.length-shop}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in');const k=t.dataset.count;if(k){const n=counts()[k],s=performance.now();const step=now=>{const q=Math.min(1,(now-s)/1200);t.textContent=Math.round(n*q);if(q<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}),{threshold:.1});
addEventListener('DOMContentLoaded',()=>$$('.rv,h2,[data-count]').forEach(e=>io.observe(e)));
const cv=document.createElement('canvas');cv.id='bg';document.body.prepend(cv);const c=cv.getContext('2d');let W,H,mx=-99,my=-99,trail=[];
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
const P=Array.from({length:innerWidth<700?30:70},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*3+1,v:Math.random()*.5+.15}));
let cur;if(fine&&!still){cur=document.createElement('div');cur.id='cursor';document.body.append(cur);document.body.classList.add('cur')}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(cur){cur.style.transform=`translate(${mx}px,${my}px)`;trail.push({x:mx,y:my,a:1});if(trail.length>25)trail.shift()}
if(!fine||still)return;const t=e.target.closest('.tilt,.mag');$$('.tilt,.mag').forEach(x=>x!==t&&(x.style.transform=''));if(!t)return;const r=t.getBoundingClientRect(),x=(mx-r.left)/r.width-.5,y=(my-r.top)/r.height-.5;
t.style.transform=t.classList.contains('mag')?`translate(${x*14}px,${y*10}px)`:`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`;
});
(function draw(){c.clearRect(0,0,W,H);c.fillStyle='#fff';P.forEach(p=>{if(!still)p.y=(p.y-p.v+H)%H;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy),k=d<120?(120-d)/4:0;c.globalAlpha=.45;c.beginPath();c.arc(p.x+(d?dx/d*k:0),p.y+(d?dy/d*k:0),p.r,0,7);c.fill()});
trail.forEach(t=>{t.a*=.9;c.globalAlpha=t.a*.6;c.beginPath();c.arc(t.x,t.y,6*t.a,0,7);c.fill()});if(!still)requestAnimationFrame(draw)})();
if(location.hash)addEventListener('load',()=>$(location.hash)?.scrollIntoView());
})();
