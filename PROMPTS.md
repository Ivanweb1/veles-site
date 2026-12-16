# Промты для генерации изображений — Главная страница «Велес»

Все промты выдержаны в **единой визуальной системе** референса **Lawora**: глубокий матовый обсидиан и тёплый графит (`#111316`), благородные акценты состаренной/сатинированной латуни и золота логотипа Велес (`#D6A046` / `#E3B857`), мягкий архитектурный направленный свет, малая глубина резкости (35mm–85mm), **без клишированных улыбающихся «стоковых юристов» и без случайного текста**.

---

## Как подключить готовые картинки к сайту

Просто сохраните сгенерированные изображения в папку [`assets/img/`](./assets/img/) под именами из таблицы ниже — **HTML редактировать не нужно**, сайт подхватит их автоматически (пока файлов нет, показываются временные превью-заглушки).

| № | Файл в `assets/img/` | Блок на главной | Пропорция / размер |
|---|---|---|---|
| 1 | `01-hero-gavel.jpg` | Главный баннер (Hero) | **16:9** (`2400×1350`) |
| 2 | `02-quiz-visual.jpg` | Левая карточка в квизе | **4:5** (`1200×1500`) |
| 3 | `03-service-fl.jpg` | Услуга: Банкротство ФЛ | **16:10** (`1600×1000`) |
| 4 | `04-service-ul.jpg` | Услуга: Банкротство ЮЛ | **16:10** (`1600×1000`) |
| 5 | `05-step-1.jpg` | Шаг 01: Выбор услуги | **16:10** (`960×600`) |
| 6 | `06-step-2.jpg` | Шаг 02: Заявка на рассмотрение | **16:10** (`960×600`) |
| 7 | `07-step-3.jpg` | Шаг 03: Связь и согласование | **16:10** (`960×600`) |
| 8 | `08-step-4.jpg` | Шаг 04: Личный кабинет | **16:10** (`960×600`) |
| 9 | `09-news-featured.jpg` | Главная карточка «Новости и кейсы» | **4:5** (`1200×1500`) |
| 10 | `10-service-fl-banner.jpg` | Баннер страницы «Банкротство физлиц» (опционально, пока подхватывает `03-service-fl.jpg`) | **16:9** (`1920×1080`) |
| 11 | `11-service-ul-banner.jpg` | Баннер страницы «Банкротство юрлиц» (опционально, пока подхватывает `04-service-ul.jpg`) | **16:9** (`1920×1080`) |

---

## Единое негативное правило (Negative Prompt — если генератор поддерживает)

```text
text, watermark, logo, letters, numbers, blurry, low quality, cartoon, 3d render plastic look, oversaturated, neon colors, cheesy smiling stock people, cluttered desk, harsh flash lighting
```

---

## 01. Главный баннер (Hero) — `01-hero-gavel.jpg`
**Сюжет:** Прямое попадание в атмосферу Lawora — матовый чёрный судейский молоток с широкой вставкой из сатинированного тёплого золота (`#D6A046`) на тёмно-графитовом столе. Правый-центр — композиционный фокус, **левая нижняя зона — глубокая чистая тень под заголовок**.

```text
Editorial studio photograph of a luxury matte-black wooden judge gavel with a brushed antique gold brass band resting diagonally on a dark charcoal slate desk, positioned slightly to the right of center so the lower left has clean dark negative space for website typography. Soft architectural side lighting casting gentle specular highlights on the satin gold metal, shallow depth of field, subtle dark leather binder blurred in the far background, refined obsidian and warm gold palette, shot on 85mm f/2.0 lens, ultra-crisp luxury legal brand photography, calm authoritative mood, no text --ar 16:9
```

---

## 02. Визуал квиза — `02-quiz-visual.jpg`
**Сюжет:** Спокойный, статусный юридический натюрморт: аккуратная тёмная папка, тяжёлая латунная перьевая ручка и листы плотной кремовой бумаги на тёмном столе. Нижняя треть затемнена под плашку с подписью.

```text
Minimalist editorial close-up photograph of a dark charcoal linen legal dossier, heavy cream cotton paper sheets without visible readable text, and a sleek brushed warm gold fountain pen resting on a dark walnut and slate desk. Soft directional window light from the side, deep obsidian shadows in the lower third for caption overlay, refined high-contrast luxury law firm aesthetic, 50mm f/2.2 lens, natural film grain, calm trustworthy atmosphere, no text or logos --ar 4:5
```

---

## 03. Банкротство физических лиц — `03-service-fl.jpg`
**Сюжет:** Ощущение спокойствия и решения вопроса для частного клиента: тёплый луч света на минималистичном столе из тёмного ореха, закрытый ноутбук/папка, архитектурная тишина. Нижняя часть уходит в глубокую тень под белый текст карточки.

```text
Atmospheric editorial interior photograph of a quiet modern consultation corner: a dark walnut table with a neat minimalist cream paper folder and warm brushed brass pen, soft golden-hour sunlight streaming across a textured dark architectural wall in the background. Calm sense of clarity, order and fresh start, deep dark shadows in the bottom half of the frame for clean white text readability, muted desaturated charcoal and warm gold tones, 35mm lens, luxury legal photography, no people, no text --ar 16:10
```

---

## 04. Банкротство юридических лиц — `04-service-ul.jpg`
**Сюжет:** Корпоративный масштаб и собранность: архитектурный фасад современного бизнес-центра из тёмного стекла и камня в сумерках с тёплым золотым свечением окон (или минималистичная тёмная переговорная).

```text
Architectural fine-art photograph of a modern dark stone and charcoal glass corporate headquarters tower at dusk, dramatic clean geometric lines, subtle warm amber and gold interior light glowing from selected executive floor windows against a deep slate twilight sky. High-contrast low-key exposure with dark moody shadows in the lower half for typography, refined monochrome charcoal and muted brass gold color grading, shot on tilt-shift 24mm architectural lens, authoritative corporate law aesthetic, no text or signage --ar 16:10
```

---

## 05. Шаг 01: Выбор услуги — `05-step-1.jpg`
**Сюжет:** Два лаконичных строгих тома/папки (символ «двух направлений — ФЛ и ЮЛ») на тёмной каменной поверхности в мягком тёплом свете.

```text
Minimalist still-life editorial photograph of two sleek matte charcoal and deep navy legal portfolios arranged neatly side by side on a dark slate surface, accented by a subtle brushed gold bookmark clip catching warm rim light. Clean composition, low-key studio lighting, refined dark obsidian and antique gold palette, 50mm macro lens, no text --ar 16:10
```

---

## 06. Шаг 02: Заявка на рассмотрение — `06-step-2.jpg`
**Сюжет:** Онлайн-формат без лишней суеты: тёмный минималистичный ноутбук под углом на матовом столе, мягкий свет латунной настольной лампы.

```text
Low-key editorial photograph of an open matte-black laptop angled neatly on a dark graphite desk, illuminated softly by a warm brushed brass architect desk lamp, subtle abstract warm glow on the screen with no readable text or UI. Calm evening studio atmosphere, obsidian shadows and warm gold highlights, shallow depth of field, 50mm lens, modern digital legal service aesthetic --ar 16:10
```

---

## 07. Шаг 03: Связь и согласование — `07-step-3.jpg`
**Сюжет:** Детали спокойной консультации без шаблонных улыбок: тёмный кожаный ежедневник, смартфон экраном вниз, латунная ручка и чашка эспрессо на столе переговорной.

```text
Refined editorial overhead three-quarter photograph of a dark leather desk blotter with a matte-black smartphone placed face down, a brushed gold pen, a dark ceramic espresso cup, and subtle warm architectural light across dark wood. Calm, discreet legal advisory atmosphere, low-key charcoal and antique gold color palette, shallow depth of field, 50mm lens, no people, no text --ar 16:10
```

---

## 08. Шаг 04: Личный кабинет — `08-step-4.jpg`
**Сюжет:** Контроль, порядок и онлайн-кабинет: строгий минималистичный рабочий стол с планшетом/ноутбуком в полумраке и тёплым золотым акцентом.

```text
Minimalist dark luxury workspace photograph featuring a sleek dark aluminum tablet resting on a matte charcoal stone desk beside a thin brushed brass tray, soft directional studio light highlighting clean edges and calm structure. Deep obsidian background, refined charcoal and warm gold tones, ultra-clean composition, 50mm lens, no readable screen text --ar 16:10
```

---

## 09. Главная карточка «Новости и кейсы» — `09-news-featured.jpg`
**Сюжет:** Классическая архитектурная строгость: фрагмент каменных колонн или тёмных переплётов юридической библиотеки в глубокой тени с мягким золотым лучом света.

```text
Moody fine-art editorial photograph of classic dark architectural stone columns and tall shadowed corridor of a modern courthouse interior, a single soft diagonal shaft of warm golden sunlight grazing the textured limestone. Deep obsidian shadows dominating the lower two-thirds for white editorial headline readability, muted charcoal and warm antique gold tones, 50mm lens, cinematic stillness, no people, no text --ar 4:5
```

---

## 10. Баннер «Банкротство физических лиц» — `10-service-fl-banner.jpg`
**Сюжет:** Широкоформатный баннер 16:9 для страницы услуги ФЛ — спокойный тёплый кабинет с аккуратной кремовой папкой и тяжёлой латунной ручкой справа от центра, глубокая чистая тень слева под белый заголовок и кнопку.

```text
Wide editorial architectural photograph of a serene private legal desk in dark smoked walnut, positioned in the right half of the frame: a clean cream cotton legal dossier bound with a subtle brushed brass clasp and an antique gold fountain pen resting beside a sleek matte-black desk lamp casting warm directional light. Left half falls into deep clean obsidian-charcoal shadow for website hero typography, shallow depth of field, calm sense of clarity and financial relief, refined charcoal and brushed gold palette, 50mm f/2.0 lens, no people, no readable text --ar 16:9
```

---

## 11. Баннер «Банкротство юридических лиц» — `11-service-ul-banner.jpg`
**Сюжет:** Широкоформатный баннер 16:9 для страницы услуги ЮЛ — тёмная архитектурная переговорная / фасад делового центра в сумерках справа, глубокая графитовая тень слева под заголовок.

```text
Wide architectural fine-art photograph of an executive modern law and corporate boardroom overlooking dark twilight glass towers, dark honed stone table in the right third accented by a subtle brushed antique brass architectural line and warm amber evening glow along the window frame. Deep clean obsidian shadow across the left half for hero typography, authoritative restrained corporate aesthetic, charcoal slate and muted warm gold palette, shot on 35mm architectural lens, ultra-crisp luxury editorial photography, no people, no text or signage --ar 16:9
```
