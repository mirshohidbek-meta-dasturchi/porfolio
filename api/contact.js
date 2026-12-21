const {handler,telegram,format}=require('./_lib');
const F=[['name','👤 Ism',1,60],['phone','📞 Telefon',1,20],['message','💬 Xabar',1,1000]];
module.exports=handler(F,async(d,b,out)=>{await telegram(format('🔵 YANGI XABAR',F,d));out(200,{message:'Xabaringiz yuborildi!'})});
