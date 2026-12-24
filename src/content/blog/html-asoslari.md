---
title: "HTML Asoslari: Noldan Örganiş Yölnomasi"
description: "HTML nima, u qanday işlaydi va qaysi tartibda örganiş kerak — teglar, atributlar, struktura va amaliy misollar bilan töliq qöllanma."
pubDate: 2026-12-03
updatedDate: 2026-12-24
tags: ["html", "web-development", "frontend", "dars", "boshlang'ich"]
---

HTML — veb-sahifaning skeleti. Siz brauzerda körayotgan har qanday sayt — sarlavhalar, paragraflar, rasmlar, tugmalar — hammasi HTML yordamida yoziladi. Bu maqolada HTML nima ekanini, qanday işlaşini va uni qaysi ketma-ketlikda örganiş kerakligini, har bir teg uçun amaliy misol bilan körib çiqamiz.

## HTML nima?

**HTML** (*HyperText Markup Language*) — dasturlaş tili emas, balki **belgilaş (markup) tili**. U brauzerga "bu matn sarlavha", "bu rasm", "bu havola" kabi ma'lumotlarni **teglar** yordamida tuşuntiradi.

- **HTML** — sahifaning tuzilişi va mazmuni (skelet).
- **CSS** — sahifaning körinişi, ranglar, şriftlar (kiyim-keçak).
- **JavaScript** — sahifaning interaktivligi, harakati (hayot, xulq-atvor).

Bu uçlik birgalikda zamonaviy veb-saytni taşkil qiladi, lekin har doim boşlanğiç nuqta — HTML.

## HTML qanday işlaydi?

Siz brauzerga `.html` kengaytmali faylni oçganingizda, brauzer quyidagi bosqiçlarni bajaradi:

1. **Öqiş** — brauzer faylni yuqoridan pastga qarab öqiydi.
2. **Tahlil qiliş (parsing)** — teglarni aniqlaydi va ularni **DOM** (Document Object Model) daraxtiga aylantiradi.
3. **Render qiliş** — DOM daraxtidagi har bir elementni ekranda çizadi.

DOM — bu HTML hujjatining xotiradagi "daraxt" körinişi: `<html>` ildiz, undan `<head>` va `<body>` şoxlari çiqadi, ular içida yana elementlar joylaşadi. JavaScript aynan şu daraxt bilan işlab, sahifani dinamik özgartira oladi.

![HTML hujjatining içki tuzilişi: DOCTYPE, html, head va body qutilari içma-iç joylaşgan](/images/blog/html-asoslari/html-structure.svg)

## Teg, element va atribut nima?

Uç asosiy tuşunçani aniq ajratib oliş kerak:

- **Teg (tag)** — burçakli qavslar içidagi buyruq: `<p>` yoki `</p>`.
- **Element** — oçuvçi teg + kontent + yopuvçi teg: `<p>Matn</p>`.
- **Atribut (attribute)** — elementga qöşimça ma'lumot beradi, oçuvçi teg içida yoziladi: `<p class="matn">`.

![Teg anatomiyasi: oçuvçi teg, atribut, kontent va yopuvçi teg körsatilgan](/images/blog/html-asoslari/tag-anatomy.svg)

Ba'zi elementlar yopuvçi tegga ega bölmaydi — ular **böş elementlar** (*void elements*) deyiladi: `<img>`, `<br>`, `<hr>`, `<input>`.

```html
<img src="mushuk.jpg" alt="Mushuk rasmi">
<br>
<hr>
```

## Birinçi HTML hujjati

Har qanday HTML fayl quyidagi skeletdan boşlanadi:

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
- `<head>` — körinmaydigan qism: sarlavha, kodirovka, taşqi fayllar havolalari.
- `<meta charset="UTF-8">` — özbekça harflar (ö, ğ, ʻ) töğri çiqişi uçun kodirovkani belgilaydi.
- `<title>` — brauzer tabidagi sarlavha.
- `<body>` — foydalanuvçi köradigan barça kontent şu yerda.

## Örganiş ketma-ketligi

Yangi boşlovçilar uçun eng samarali tartib — oddiydan murakkabga qarab boriş. Quyidagi yölnoma şu mantiqda tuzilgan:

![Önta bosqiçdan iborat HTML örganiş yölnomasi: struktura, sarlavha, formatlaş, havola, rasm, röyxat, jadval, forma, semantik teglar, div/span](/images/blog/html-asoslari/learning-path.svg)

### 1-bosqiç: Sarlavhalar va paragraflar

`<h1>` dan `<h6>` gaça sarlavha darajalarini bildiradi, `<p>` esa paragraf uçun işlatiladi.

```html
<h1>Eng katta sarlavha</h1>
<h2>Ikkinchi daraja</h2>
<h3>Uchinchi daraja</h3>
<p>Bu oddiy matn paragrafi. Sahifadagi asosiy matnlar shu teg ichida yoziladi.</p>
```

> **Qoida:** `<h1>` har sahifada faqat bitta marta, eng muhim sarlavha uçun işlatiladi.

### 2-bosqiç: Matnni formatlaş

```html
<p>
  Bu <strong>muhim</strong> so'z va bu <em>urg'u</em> bilan aytilgan so'z.
  Bu <b>qalin</b>, bu <i>qiya</i>, va bu <mark>belgilangan</mark> matn.
</p>
<p>Birinchi qator<br>Ikkinchi qator (yangi satr)</p>
```

`<strong>` va `<b>` ikkalasi ham qalin körinadi, lekin `<strong>` matnga semantik jihatdan "muhim" ma'no beradi — bu skrin-riderlar va qidiruv tizimlari uçun farq qiladi. Xuddi şunday, `<em>` va `<i>` orasidagi farq ham mazmun va köriniş masalasi.

### 3-bosqiç: Havolalar (link)

```html
<a href="https://uz.wikipedia.org" target="_blank">Vikipediyaga o'tish</a>
<a href="#bolim2">Sahifa ichidagi bo'limga o'tish</a>
<a href="mailto:info@example.uz">Email yuborish</a>
```

- `href` — havola manzili (majburiy atribut).
- `target="_blank"` — yangi tabda oçiş.

### 4-bosqiç: Rasmlar

```html
<img src="/images/manzara.jpg" alt="Tog' manzarasi" width="600" height="400">
```

- `src` — rasm manzili.
- `alt` — rasm yuklanmasa yoki köriş qobiliyati bölmagan foydalanuvçilar uçun matnli tavsif. Bu atributni heç qaçon böş qoldirmang.

### 5-bosqiç: Röyxatlar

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

`<ul>` (*unordered list*) — belgi bilan, `<ol>` (*ordered list*) — raqam bilan. `<li>` (*list item*) har ikkalasida ham röyxat elementi.

### 6-bosqiç: Jadvallar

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
- `<th>` (*table header*) — sarlavha katakçasi (qalin va markazlaştirilgan çiqadi).
- `<td>` (*table data*) — oddiy ma'lumot katakçasi.

### 7-bosqiç: Formalar

```html
<form action="/yuborish" method="POST">
  <label for="ism">Ismingiz:</label>
  <input type="text" id="ism" name="ism" placeholder="Ismingizni kiriting">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <button type="submit">Yuborish</button>
</form>
```

- `<form>` — foydalanuvçi kiritgan ma'lumotlarni serverga yuboriş uçun konteyner.
- `<input type="...">` — turi `text`, `email`, `password`, `checkbox`, `radio` va boşqalar bölişi mumkin.
- `<label for="...">` — inputga biriktirilgan yorliq, `for` atributi inputning `id` siga mos kelişi kerak.

### 8-bosqiç: Semantik teglar

HTML5 sahifaning turli qismlarini mazmuniga qarab nomlaş uçun maxsus teglar kiritgan. Ular `<div>` ga qaraganda brauzer, qidiruv tizimlari va skrin-riderlar uçun ança tuşunarli:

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
| `<header>` | Sahifa yoki bölim boşi |
| `<nav>` | Navigatsiya havolalari |
| `<main>` | Sahifaning asosiy kontenti (bittadan böladi) |
| `<article>` | Mustaqil, öz-öziça tuşunarli kontent (masalan, blog posti) |
| `<section>` | Mavzu böyiça guruhlangan bölim |
| `<aside>` | Yon kontent (reklama, boğliq havolalar) |
| `<footer>` | Sahifa yoki bölim oxiri |

### 9-bosqiç: `<div>` va `<span>`

Semantik teg topilmagan hollarda işlatiladigan "universal" konteynerlar:

```html
<div class="karta">
  Bu <span style="color:red;">qizil</span> so'zli blok konteyner.
</div>
```

- `<div>` — **blok** darajali konteyner (yangi qatordan boşlanadi), katta bölaklarni guruhlaşda işlatiladi.
- `<span>` — **satr içi (inline)** konteyner, matn içidagi kiçik qismni belgilaşda işlatiladi.

## Izohlar

Kod içida özingizga yoki boşqa dasturçilarga eslatma qoldiriş uçun:

```html
<!-- Bu izoh, brauzerda ko'rinmaydi -->
<p>Bu esa oddiy matn.</p>
```

## Xulosa

HTML örganiş — veb-dasturlaşning birinçi va eng muhim qadami. Tartib şunday bölişi tavsiya etiladi: **struktura → matn teglari → havola/rasm → röyxat/jadval → forma → semantik teglar → `div`/`span`**. Har bir bosqiçda öz qölingiz bilan kod yozib, brauzerda natijani körib boriş eng samarali usul.

Keyingi maqolada HTML elementlariga **CSS** yordamida dizayn berişni — ranglar, şriftlar va joylaşuvni — körib çiqamiz.
