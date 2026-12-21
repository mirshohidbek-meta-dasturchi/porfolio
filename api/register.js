const crypto=require('crypto');
const {handler,telegram,format,redis}=require('./_lib');
const F=[['firstName','👤 Ism',1,60],['lastName','👤 Familiya',1,60],['phone','📞 Telefon',1,20],['telegram','📱 Telegram',1,40],['email','✉️ Email',1,100]];
module.exports=handler(F,async(d,b,out)=>{const p=typeof b.password==='string'?b.password:'';
if(p.length<8||p.length>128)return out(400,{error:'Parol 8–128 belgi bo‘lsin'});if(p!==b.confirm)return out(400,{error:'Parollar mos emas'});
const salt=crypto.randomBytes(16).toString('hex'),hash=crypto.scryptSync(p,salt,64).toString('hex');
const r=await redis('SET','user:'+d.email.toLowerCase(),JSON.stringify({...d,salt,hash,created:new Date().toISOString()}),'NX');
if(!r)return out(503,{error:'Ma’lumotlar bazasi hali ulanmagan.'});if(r.result!=='OK')return out(409,{error:'Bu email allaqachon ro‘yxatdan o‘tgan.'});
try{await telegram(format('🟢 YANGI FOYDALANUVCHI',F,d))}catch(e){console.error(e.message)}
out(201,{message:'Ro‘yxatdan muvaffaqiyatli o‘tdingiz!'})});
