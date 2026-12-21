const Sound=(()=>{let ctx,on=localStorage.getItem('snd')!=='off',vol=+(localStorage.getItem('vol')||.5);
function tone(f,d,t=0,type='sine',to){if(!on)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();const s=ctx.currentTime+t,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(vol*.25+.0001,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ctx.destination);o.start(s);o.stop(s+d)}catch(e){}}
return{click:()=>tone(520,.08,0,'triangle',300),whoosh:()=>tone(150,.35,0,'sawtooth',900),pop:(i=0)=>tone(330+i*110,.18,0,'square',160),
intro(){[262,330,392,523,784].forEach((f,i)=>tone(f,.7,i*.12,'triangle'));tone(70,1.2,0,'sine',35)},
success(){[523,659,1047].forEach((f,i)=>tone(f,.25,i*.1))},error(){tone(180,.3,0,'square',90)},
get on(){return on},get vol(){return vol},toggle(){on=!on;localStorage.setItem('snd',on?'on':'off')},setVol(v){vol=+v;localStorage.setItem('vol',v)}}})();
