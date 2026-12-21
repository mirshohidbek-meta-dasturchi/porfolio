// Yangi loyiha: ro'yxatga bitta obyekt qo'shing.
// {name, url, platform:'Vercel'|'Netlify', favicon:'', description, shop:true|false}
const V=(name,url,description,shop=true)=>({name,url,platform:'Vercel',favicon:'',description,shop});
const N=(slug,name,description,shop=false,host='mirshohidbek-')=>({name,url:`https://${host}${slug}.netlify.app/`,platform:'Netlify',favicon:'',description,shop});
window.PROJECTS=[
V('Rolex','https://rolex1-mauve.vercel.app/','Soatlar sayti'),
V('ProMebel','https://mebelpro-psi.vercel.app/','Mebel sayti'),
V('VeloOlam','https://veloolam-tawny.vercel.app/','Velosipedlar sayti'),
V('MotoBike','https://motobike-six.vercel.app/','Mototexnika sayti'),
V('Archa','https://archa-gilt.vercel.app/','Archalar sayti'),
V('AtirShop','https://atirshop-eta.vercel.app/','Atirlar do‘koni'),
V('Asbob','https://asbob.vercel.app/','Asboblar sayti'),
V('TV','https://tv-kappa-rust.vercel.app/','Televizorlar sayti'),
V('Bag','https://bag-alpha-98f5.vercel.app/','Sumkalar sayti'),
N('5-maktab','5-Maktab','Maktab sayti'),N('school','School','Ta’lim sayti'),N('playzone','PlayZone','O‘yinlar sayti'),N('bird','Bird','Qushlar mavzusidagi loyiha'),
N('xiaomi','Xiaomi','Xiaomi mahsulotlari sayti'),N('byd','BYD','BYD avtomobillari sayti'),N('fruit','Fruit','Mevalar sayti'),N('soyabon','Soyabon','Soyabonlar sayti'),
N('luxora','Luxora','Luxora sayti'),N('sneakers','Sneakers','Krossovkalar sayti'),N('supreme','Supreme','Supreme uslubidagi sayt'),N('kundalik','Kundalik','Kundalik loyihasi'),
N('antistress','AntiStress','Dam olish uchun loyiha'),N('oshoxnajihozlari','Oshxona jihozlari','Oshxona jihozlari sayti'),N('nihollari','Nihollar','Nihollar sayti'),N('planshet','Planshet','Planshetlar sayti'),
N('ilova','Ilova','Ilova loyihasi'),N('door','Door','Eshiklar sayti'),N('pen','Pen','Ruchkalar sayti'),N('kasb','Kasb','Kasblar haqida sayt'),N('ball','Ball','To‘plar sayti'),
N('kloviatura','Klaviatura','Klaviaturalar sayti'),N('mouse','Mouse','Sichqonchalar sayti'),N('changilari','Changilar','Chang‘ilar sayti'),N('quloqchin','Quloqchin','Quloqchinlar sayti'),
N('mikro','Mikro','Mikro loyihasi'),N('qandil','Qandil','Qandillar sayti'),N('ai','AI','Sun’iy intellekt loyihasi'),N('plisoz','Plisoz','Plisoz loyihasi',false,'mirshohidbe-'),
N('termizlari','Termizlar','Termiz mavzusidagi loyiha'),N('proper','Proper','Proper loyihasi'),N('englishlife','English Life','Ingliz tili sayti'),N('sakura','Sakura','Sakura sayti')];
