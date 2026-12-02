---
title: "HTML Asoslari: Noldan O'rganish Yo'lnomasi"
description: "HTML nima, u qanday ishlaydi va qaysi tartibda o'rganish kerak — teglar, atributlar, struktura va amaliy misollar bilan to'liq qo'llanma."
pubDate: 2026-12-03
tags: ["html", "web-development", "frontend", "dars", "boshlang'ich"]
---

HTML — veb-sahifaning skeleti. Siz brauzerda ko'rayotgan har qanday sayt — sarlavhalar, paragraflar, rasmlar, tugmalar — hammasi HTML yordamida yoziladi. Bu maqolada HTML nima ekanini, qanday ishlashini va uni qaysi ketma-ketlikda o'rganish kerakligini, har bir teg uchun amaliy misol bilan ko'rib chiqamiz.

## HTML nima?

**HTML** (*HyperText Markup Language*) — dasturlash tili emas, balki **belgilash (markup) tili**. U brauzerga "bu matn sarlavha", "bu rasm", "bu havola" kabi ma'lumotlarni **teglar** yordamida tushuntiradi.

- **HTML** — sahifaning tuzilishi va mazmuni (skelet).
- **CSS** — sahifaning ko'rinishi, ranglar, shriftlar (kiyim-kechak).
- **JavaScript** — sahifaning interaktivligi, harakati (hayot, xulq-atvor).

Bu uchlik birgalikda zamonaviy veb-saytni tashkil qiladi, lekin har doim boshlang'ich nuqta — HTML.

## HTML qanday ishlaydi?

Siz brauzerga `.html` kengaytmali faylni ochganingizda, brauzer quyidagi bosqichlarni bajaradi:

1. **O'qish** — brauzer faylni yuqoridan pastga qarab o'qiydi.
2. **Tahlil qilish (parsing)** — teglarni aniqlaydi va ularni **DOM** (Document Object Model) daraxtiga aylantiradi.
3. **Render qilish** — DOM daraxtidagi har bir elementni ekranda chizadi.

DOM — bu HTML hujjatining xotiradagi "daraxt" ko'rinishi: `<html>` ildiz, undan `<head>` va `<body>` shoxlari chiqadi, ular ichida yana elementlar joylashadi. JavaScript aynan shu daraxt bilan ishlab, sahifani dinamik o'zgartira oladi.

![HTML hujjatining ichki tuzilishi: DOCTYPE, html, head va body qutilari ichma-ich joylashgan](/images/blog/html-asoslari/html-structure.svg)

## Teg, element va atribut nima?

Uch asosiy tushunchani aniq ajratib olish kerak:

- **Teg (tag)** — burchakli qavslar ichidagi buyruq: `<p>` yoki `</p>`.
- **Element** — ochuvchi teg + kontent + yopuvchi teg: `<p>Matn</p>`.
- **Atribut (attribute)** — elementga qo'shimcha ma'lumot beradi, ochuvchi teg ichida yoziladi: `<p class="matn">`.

![Teg anatomiyasi: ochuvchi teg, atribut, kontent va yopuvchi teg ko'rsatilgan](/images/blog/html-asoslari/tag-anatomy.svg)

Ba'zi elementlar yopuvchi tegga ega bo'lmaydi — ular **bo'sh elementlar** (*void elements*) deyiladi: `<img>`, `<br>`, `<hr>`, `<input>`.

```html
<img src="mushuk.jpg" alt="Mushuk rasmi">
<br>
<hr>
```

## Birinchi HTML hujjati

Har qanday HTML fayl quyidagi skeletdan boshlanadi:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <title>Mening birinchi sahifam</title>
</head>
<body>
    <h1>Salom, dunyo!</h1>
    <p>Bu mening birinchi HTML sahifam.</p>
</body>
</html>
```

Har bir qator nima qiladi:

- `<!DOCTYPE html>` — brauzerga "bu HTML5 hujjati" deb aytadi.
- `<html lang="uz">` — butun hujjatning ildiz elementi, `lang` atributi tilni bildiradi.
- `<head>` — ko'rinmaydigan qism: sarlavha, kodировка, tashqi fayllar havolalari.
- `<meta charset="UTF-8">` — o'zbekcha harflar (o', g', ʻ) to'g'ri chiqishi uchun kodировкани belgilaydi.
- `<title>` — brauzer tabidagi sarlavha.
- `<body>` — foydalanuvchi ko'radigan barcha kontent shu yerda.

## O'rganish ketma-ketligi

Yangi boshlovchilar uchun eng samarali tartib — oddiydan murakkabga qarab borish. Quyidagi yo'lnoma shu mantiqda tuzilgan:

![O'nta bosqichdan iborat HTML o'rganish yo'lnomasi: struktura, sarlavha, formatlash, havola, rasm, ro'yxat, jadval, forma, semantik teglar, div/span](/images/blog/html-asoslari/learning-path.svg)

### 1-bosqich: Sarlavhalar va paragraflar

`<h1>` dan `<h6>` gacha sarlavha darajalarini bildiradi, `<p>` esa paragraf uchun ishlatiladi.

```html
<h1>Eng katta sarlavha</h1>
<h2>Ikkinchi daraja</h2>
<h3>Uchinchi daraja</h3>
<p>Bu oddiy matn paragrafi. Sahifadagi asosiy matnlar shu teg ichida yoziladi.</p>
```

> **Qoida:** `<h1>` har sahifada faqat bitta marta, eng muhim sarlavha uchun ishlatiladi.

### 2-bosqich: Matnni formatlash

```html
<p>
  Bu <strong>muhim</strong> so'z va bu <em>urg'u</em> bilan aytilgan so'z.
  Bu <b>qalin</b>, bu <i>qiya</i>, va bu <mark>belgilangan</mark> matn.
</p>
<p>Birinchi qator<br>Ikkinchi qator (yangi satr)</p>
```

`<strong>` va `<b>` ikkalasi ham qalin ko'rinadi, lekin `<strong>` matnga semantik jihatdan "muhim" ma'no beradi — bu skrin-riderlar va qidiruv tizimlari uchun farq qiladi. Xuddi shunday, `<em>` va `<i>` orasidagi farq ham mazmun va ko'rinish masalasi.

### 3-bosqich: Havolalar (link)

```html
<a href="https://uz.wikipedia.org" target="_blank">Vikipediyaga o'tish</a>
<a href="#bolim2">Sahifa ichidagi bo'limga o'tish</a>
<a href="mailto:info@example.uz">Email yuborish</a>
```

- `href` — havola manzili (majburiy atribut).
- `target="_blank"` — yangi tabda ochish.

### 4-bosqich: Rasmlar

```html
<img src="/images/manzara.jpg" alt="Tog' manzarasi" width="600" height="400">
```

- `src` — rasm manzili.
- `alt` — rasm yuklanmasa yoki ko'rish qobiliyati bo'lmagan foydalanuvchilar uchun matnli tavsif. Bu atributni hech qachon bo'sh qoldirmang.

### 5-bosqich: Ro'yxatlar

```html
<!-- Tartibsiz ro'yxat -->
<ul>
  <li>Olma</li>
  <li>Anor</li>
  <li>Uzum</li>
</ul>

<!-- Tartibli ro'yxat -->
<ol>
  <li>Xamirni tayyorlang</li>
  <li>30 daqiqa tindiring</li>
  <li>Pishiring</li>
</ol>
```

`<ul>` (*unordered list*) — belgi bilan, `<ol>` (*ordered list*) — raqam bilan. `<li>` (*list item*) har ikkalasida ham ro'yxat elementi.

### 6-bosqich: Jadvallar

```html
<table>
  <tr>
    <th>Ism</th>
    <th>Yosh</th>
  </tr>
  <tr>
    <td>Jasur</td>
    <td>25</td>
  </tr>
  <tr>
    <td>Dilnoza</td>
    <td>22</td>
  </tr>
</table>
```

- `<table>` — jadval konteyneri.
- `<tr>` (*table row*) — qator.
- `<th>` (*table header*) — sarlavha katakchasi (qalin va markazlashtirilgan chiqadi).
- `<td>` (*table data*) — oddiy ma'lumot katakchasi.

### 7-bosqich: Formalar

```html
<form action="/yuborish" method="POST">
  <label for="ism">Ismingiz:</label>
  <input type="text" id="ism" name="ism" placeholder="Ismingizni kiriting">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <button type="submit">Yuborish</button>
</form>
```

- `<form>` — foydalanuvchi kiritgan ma'lumotlarni serverga yuborish uchun konteyner.
- `<input type="...">` — turi `text`, `email`, `password`, `checkbox`, `radio` va boshqalar bo'lishi mumkin.
- `<label for="...">` — inputga biriktirilgan yorliq, `for` atributi inputning `id` siga mos kelishi kerak.

### 8-bosqich: Semantik teglar

HTML5 sahifaning turli qismlarini mazmuniga qarab nomlash uchun maxsus teglar kiritgan. Ular `<div>` ga qaraganda brauzer, qidiruv tizimlari va skrin-riderlar uchun ancha tushunarli:

```html
<header>
  <h1>Sayt nomi</h1>
  <nav>
    <a href="/">Bosh sahifa</a>
    <a href="/blog">Blog</a>
  </nav>
</header>

<main>
  <article>
    <h2>Maqola sarlavhasi</h2>
    <p>Maqola matni...</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 Barcha huquqlar himoyalangan.</p>
</footer>
```

| Teg | Vazifasi |
| :--- | :--- |
| `<header>` | Sahifa yoki bo'lim boshi |
| `<nav>` | Navigatsiya havolalari |
| `<main>` | Sahifaning asosiy kontenti (bittadan bo'ladi) |
| `<article>` | Mustaqil, o'z-o'zicha tushunarli kontent (masalan, blog posti) |
| `<section>` | Mavzu bo'yicha guruhlangan bo'lim |
| `<aside>` | Yon kontent (reklama, bog'liq havolalar) |
| `<footer>` | Sahifa yoki bo'lim oxiri |

### 9-bosqich: `<div>` va `<span>`

Semantik teg topilmagan hollarda ishlatiladigan "universal" konteynerlar:

```html
<div class="karta">
  Bu <span style="color:red;">qizil</span> so'zli blok konteyner.
</div>
```

- `<div>` — **blok** darajali konteyner (yangi qatordan boshlanadi), katta bo'laklarni guruhlashda ishlatiladi.
- `<span>` — **satr ichi (inline)** konteyner, matn ichidagi kichik qismni belgilashda ishlatiladi.

## Izohlar

Kod ichida o'zingizga yoki boshqa dasturchilarga eslatma qoldirish uchun:

```html
<!-- Bu izoh, brauzerda ko'rinmaydi -->
<p>Bu esa oddiy matn.</p>
```

## Xulosa

HTML o'rganish — veb-dasturlashning birinchi va eng muhim qadami. Tartib shunday bo'lishi tavsiya etiladi: **struktura → matn teglari → havola/rasm → ro'yxat/jadval → forma → semantik teglar → `div`/`span`**. Har bir bosqichda o'z qo'lingiz bilan kod yozib, brauzerda natijani ko'rib borish eng samarali usul.

Keyingi maqolada HTML elementlariga **CSS** yordamida dizayn berishni — ranglar, shriftlar va joylashuvni — ko'rib chiqamiz.
