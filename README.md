# MyTester.app — Geçici Tanıtım & SEO Sayfası (`coming-soon/`)

Ana proje canlıya çıkana kadar `https://mytester.app/` üzerinde yayınlayabileceğiniz, **sıfır bağımlılıklı (saf HTML/CSS/JS)** ve SEO uyumlu tek sayfa tanıtım paketidir.

Ana Vite/Firebase projenizin kodlarına dokunulmamıştır; bu klasör tek başına herhangi bir statik sunucuya yüklenebilir.

## Klasör İçeriği
- `index.html` — İngilizce (global SEO) ana sayfa (`https://mytester.app/`)
- `tr/index.html` — Türkçe SEO sayfası (`https://mytester.app/tr/`)
- `styles.css` — Proje tasarım sistemine (`#F6F7FB` / `#0D0F1A`, `#0B78E5 → #4F3EF5 → #7B1CE8`) birebir uyumlu stiller ve Dark/Light tema desteği
- `script.js` — Tema geçişi, rol seçimi ve bekleme listesi (waitlist) formu yönetimi
- `robots.txt` & `sitemap.xml` — Google / Bing indeksleme ve `hreflang` (EN/TR) yapılandırması
- `favicon.svg`, `og-card.jpg`, `assets/logo.png` — Projenin `public/` klasöründen kopyalanan gerçek marka varlıkları

## Bekleme Listesi (E-posta Toplama) Bağlantısı
Form şu an varsayılan olarak tarayıcıda (`localStorage`) onay gösterir. E-postaları doğrudan almak için `index.html` ve `tr/index.html` içindeki `<form id="waitlist-form">` etiketine ücretsiz bir **Formspree** / **Web3Forms** endpoint'i eklemeniz yeterli:

```html
<form id="waitlist-form" class="waitlist-form" data-endpoint="https://formspree.io/f/BURAYA_ID">
```

## Hızlı Yayınlama
- **Vercel / Netlify / Cloudflare Pages:** Sadece `coming-soon` klasörünü yükleyin (build komutu gerekmez, publish directory: `.`).
- **cPanel / Nginx / Apache:** `coming-soon` klasörünün **içindeki** tüm dosya ve alt klasörleri (`index.html`, `tr/`, `assets/`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `og-card.jpg`) `public_html/` dizinine yükleyin.

## Yerelde Önizleme
```bash
npx serve coming-soon
```
veya:
```bash
python3 -m http.server 8080 --directory coming-soon
```
Ardından `http://localhost:8080/` (EN) ve `http://localhost:8080/tr/` (TR) adreslerini açın.
