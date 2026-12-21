# MIRSHOHIDBEK portfolio
## 1. GitHub
github.com → New repository → `portfolio`. Keyin loyiha papkasida:

    git init
    git add .
    git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/USERNAME/portfolio.git
    git push -u origin main

## 2. Telegram bot
1. @BotFather → /newbot (yoki mavjud bot) → tokenni oling.
2. O'z botingizga /start yozing.
3. Brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` oching, `chat.id` raqamini oling.
Tokenni hech kimga bermang va kodga yozmang.

## 3. Vercel
vercel.com → Add New Project → GitHub repository'ni tanlang (Framework: Other, build buyrug'i yo'q).
Settings → Environment Variables:
- TELEGRAM_BOT_TOKEN
- TELEGRAM_CHAT_ID

## 4. Ma'lumotlar bazasi (ro'yxatdan o'tish uchun shart)
Vercel → Storage → Upstash Redis yarating va loyihaga ulang. O'zgaruvchilar o'zi qo'shiladi.
Parollar ochiq saqlanmaydi (scrypt hash).

## 5. Deploy va tekshirish
Deploy (o'zgaruvchi qo'shgach, Redeploy). Buyurtma, aloqa va ro'yxatdan o'tish formalarini sinab ko'ring.
API kompyuterda ishlashi uchun: `npx vercel dev`.

## Yangi loyiha qo'shish
config/projects.js ro'yxatiga:

    {name:'Nomi', url:'https://...', platform:'Vercel', favicon:'', description:'Tavsif', shop:false},
