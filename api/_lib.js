const esc=s=>s.replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
const mem=new Map();
async function redis(...cmd){const url=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL,t=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN;if(!url||!t)return null;
const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+t},body:JSON.stringify(cmd)});const d=await r.json();if(!r.ok||d.error)throw new Error('redis');return d}
async function limited(ip){const key='rl:'+ip;const d=await redis('INCR',key);if(d){if(d.result===1)await redis('EXPIRE',key,600);return d.result>5}
const now=Date.now(),a=(mem.get(key)||[]).filter(t=>now-t<600000);a.push(now);mem.set(key,a);return a.length>5}
async function telegram(text){const {TELEGRAM_BOT_TOKEN:t,TELEGRAM_CHAT_ID:chat_id}=process.env;if(!t||!chat_id)throw new Error('env');
const r=await fetch(`https://api.telegram.org/bot${t}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id,text,parse_mode:'HTML'})});if(!r.ok)throw new Error('telegram '+r.status)}
// fields: [key, label, required, max]
function handler(fields,run){return async(req,res)=>{const out=(c,b)=>res.status(c).json(b);
if(req.method!=='POST')return out(405,{error:'Faqat POST'});
try{const b=req.body||{};if(b.website)return out(200,{message:'Qabul qilindi'});
const data={};for(const [k,label,req_,max=200] of fields){const v=typeof b[k]==='string'?b[k].trim():'';if(req_&&!v)return out(400,{error:label+' kiritilmagan'});if(v.length>max)return out(400,{error:label+' juda uzun'});data[k]=v}
if(data.phone&&!/^\+?[\d\s()-]{9,20}$/.test(data.phone))return out(400,{error:'Telefon noto‘g‘ri'});
if(data.email&&!/^\S+@\S+\.\S+$/.test(data.email))return out(400,{error:'Email noto‘g‘ri'});
if(await limited(String(req.headers['x-forwarded-for']||'').split(',')[0]))return out(429,{error:'Juda ko‘p so‘rov. 10 daqiqadan keyin urining.'});
await run(data,b,out)}catch(e){console.error(e.message);out(500,{error:'Yuborilmadi. Telegram orqali yozing: @alpha_a27'})}}}
const format=(title,fields,d)=>title+'\n\n'+fields.filter(([k])=>d[k]).map(([k,l])=>`${l}: ${esc(d[k])}`).join('\n');
module.exports={handler,telegram,format,redis};
