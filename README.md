# Oydina — 2 Yosh Tug'ilgan Kun Sayti 🎂

React + Vite bilan qilingan animatsion tug'ilgan kun sayti. Sayt ochilganda avval 3-2-1 sanoq boradi,
so'ng shar "yoriladi" va ichidan tasodifiy hayvoncha/gul/o'yinchoq chiqadi, keyin asosiy sahifaga o'tadi.

## Kompyuteringizda ishga tushirish

```bash
npm install
npm run dev
```

Keyin brauzerda `http://localhost:5173` manzilini oching.

## Production uchun build qilish

```bash
npm run build
```

Bu `dist/` papkasini yaratadi — shu papka hostingga yuklanadi.

---

## Vercelga qo'yish (eng oson yo'l)

**1-usul — vercel.com orqali (kod yozmasdan):**
1. Bu loyihani GitHub'ga yuklang (pastdagi bo'limga qarang).
2. [vercel.com](https://vercel.com) ga kiring, GitHub akkauntingiz bilan ro'yxatdan o'ting.
3. "Add New Project" → GitHub repo'ingizni tanlang.
4. Vercel avtomatik aniqlaydi: Framework — **Vite**, Build command — `npm run build`, Output — `dist`.
5. "Deploy" tugmasini bosing. 1 daqiqada tayyor link chiqadi.

**2-usul — terminal orqali:**
```bash
npm install -g vercel
vercel
```
Savollarga "Enter" bosib o'ting, oxirida sizga tayyor link beradi.

---

## GitHub Pages'ga qo'yish

1. Loyihani GitHub'ga yuklang:
```bash
git init
git add .
git commit -m "Oydina tug'ilgan kun sayti"
git branch -M main
git remote add origin https://github.com/FOYDALANUVCHI_NOMI/REPO_NOMI.git
git push -u origin main
```

2. `gh-pages` paketini o'rnating:
```bash
npm install --save-dev gh-pages
```

3. `package.json` ichiga quyidagilarni qo'shing:
```json
"homepage": "https://FOYDALANUVCHI_NOMI.github.io/REPO_NOMI",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

4. `vite.config.js` ichida `base` qo'shing:
```js
export default defineConfig({
  plugins: [react()],
  base: '/REPO_NOMI/',
})
```

5. Deploy qiling:
```bash
npm run deploy
```

Sayt `https://FOYDALANUVCHI_NOMI.github.io/REPO_NOMI` manzilida ishga tushadi.

---

## Loyiha tuzilishi

```
src/
  components/
    Intro.jsx         # 3-2-1 sanoq + shar yorilish animatsiyasi
    BalloonField.jsx   # Fondagi uchayotgan sharlar
    Hero.jsx            # Asosiy sarlavha va "2" raqami
    AnimalParade.jsx    # Bosilganda konfeti otadigan hayvonchalar
    WishCard.jsx        # Tabrik matni
    Celebrate.jsx        # "Bayramni boshla" tugmasi
  hooks/
    useReveal.js         # Skroll qilganda paydo bo'lish animatsiyasi
  App.jsx
  App.css
```

## O'zgartirish kerak bo'lsa

- **Tabrik matni** — `src/components/WishCard.jsx` ichida.
- **Rang palitrasi** — `src/App.css` faylining eng tepasidagi `:root` bo'limida.
- **Intro'dagi sovg'alar** (ayiq/quyon/gul/o'yinchoq) — `src/components/Intro.jsx` ichidagi `SURPRISES` massivi.
