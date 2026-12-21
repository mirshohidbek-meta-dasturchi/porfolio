(()=>{const el=document.getElementById('intro');if(!el)return;
if((sessionStorage.getItem('intro')&&!location.search.includes('intro=1'))){el.remove();return}
document.body.classList.add('lock');const goo=el.querySelector('.goo'),r=Math.random;
for(let i=0;i<14;i++){const d=document.createElement('i'),s=30+r()*150;d.style.cssText=`width:${s}px;height:${s}px;left:${r()*95}%;top:${r()*95}%;animation-duration:${4+r()*6}s;animation-delay:${-r()*6}s;--x:${r()*240-120}px;--y:${r()*240-120}px`;if(i%4===3)d.className='b';goo.append(d)}
const tiles=el.querySelector('.tiles');for(let i=0;i<48;i++){const t=document.createElement('i');t.className='t'+Math.floor(r()*5);t.style.transitionDelay=(i%8+Math.floor(i/8))*35+'ms';tiles.append(t)}
const cv=el.querySelector('canvas'),c=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
function boom(){const P=Array.from({length:innerWidth<700?90:200},()=>{const a=r()*6.28,v=3+r()*14;return{x:cv.width/2,y:cv.height/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:2+r()*6,c:['#fff','#1f4fd8','#ffb26b'][r()*3|0]}});let n=0;(function f(){c.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.15;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r*(1-n/90),0,7);c.fill()});if(++n<90)requestAnimationFrame(f)})()}
const at=(ms,f)=>setTimeout(f,ms),start=el.querySelector('#start'),word=el.querySelector('.word');
start.onclick=e=>{start.disabled=true;Sound.intro();
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return done();
const b=start.getBoundingClientRect(),rip=document.createElement('span');rip.className='ripple';start.append(rip);
for(let i=0;i<5;i++){const g=document.createElement('b');g.className='ring';g.style.cssText=`left:${b.x+b.width/2}px;top:${b.y+b.height/2}px;border-color:${i%2?'#fff':'#ffa04d'};animation-delay:${i*.13}s`;el.append(g)}
boom();at(800,()=>{tiles.classList.add('on');Sound.whoosh()});
['CREATIVE','DESIGN','CODE'].forEach((t,i)=>at(1700+i*450,()=>{word.innerHTML=`<span>${t}</span>`;Sound.pop(i)}));
at(3050,()=>{word.innerHTML='<span class="depth">MIRSHOHIDBEK</span>';Sound.success()});at(4500,done)};
function done(){sessionStorage.setItem('intro','1');el.classList.add('out');Sound.whoosh();at(700,()=>{el.remove();document.body.classList.remove('lock');document.body.classList.add('entered')})}})();
