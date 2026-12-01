<div align="center">

<img src="docs/screenshots.png" alt="QR Master Pro — generator, editor & scanner" width="980">

# 🔲 QR Master Pro
**A complete PHP QR-code toolkit — 50+ code types, logo & gradient customization, PNG/JPG/SVG/PDF export, and a client-side scanner. No database, no external APIs, 100% private.**

![php](https://img.shields.io/badge/PHP-7.4%2B%20(8%20recommended)-777BB4?logo=php&logoColor=white)
![js](https://img.shields.io/badge/client--side-100%25-3AA655)
![deps](https://img.shields.io/badge/database-none-8A6CFF)
![license](https://img.shields.io/badge/license-MIT-B7FF45)

</div>

---

## ✨ Features

| | |
|---|---|
| 🔣 **50+ QR types** | URLs, text, email, phone, WiFi, WhatsApp, Bitcoin & crypto payments, vCard, SMS, calendar events, social profiles & more |
| 🎨 **Full customization** | foreground/background colors, gradients, size, margin, error-correction level, **embedded logo** |
| 💾 **4 export formats** | PNG (transparent), JPG (solid), SVG (vector), PDF (print-ready) |
| 📷 **Built-in scanner** | decode QRs from uploaded / drag-&-dropped images (JPG, PNG, WebP) — runs entirely in the browser |
| 🌓 **Light & dark mode** | one-click theme toggle |
| 📱 **Responsive** | clean, mobile-first design |
| 🔒 **100% client-side** | generation & scanning happen in your browser — nothing is stored or sent anywhere |
| 💼 **Production ready** | SEO-optimized meta, AdSense-friendly layout, legal pages included (Privacy, Terms, Cookies, Disclaimer, About) |

## 🚀 Install (2 minutes, no database)

1. Upload the folder to any PHP 7.4+ host (Apache/Nginx) — cPanel file manager or FTP
2. Extract and you're done — open your domain

That's it. No MySQL, no composer, no build step. (PHP 8 recommended; GD/Imagick only if you enable the optional server-side helpers.)

## 📁 Structure

```
QR Master Pro/
├── index.php          # app: hero, scanner, generator, editor, contact, FAQ
├── header.php         # SEO meta, theme bootstrap
├── footer.php         # navigation + legal links
├── About / Privacy / Terms / Cookie-Policy / Disclaimer .php
└── assets/
    ├── css/style.css  # design system (custom properties, dark mode)
    └── js/            # qrcode.min.js · jsqr.min.js · app.js · admin.js
```

## 🧩 Tech

- **qrcode.min.js** — QR rendering engine (client-side)
- **jsQR** — image decoding for the scanner
- **Vanilla PHP templates** — header/footer includes, zero framework
- Modern CSS: custom properties, responsive grid, dark mode via `[data-theme]`

## 💡 Ideas to extend

- Batch generation (CSV → QR set)
- REST endpoint (PHP) for programmatic QR generation
- Download analytics with optional SQLite logging

## 📄 License

MIT — free for personal & commercial projects.

---

<div align="center">
<b>Developed by Awais Ur Rehman</b> · <a href="mailto:Awaisdev5765@gmail.com">Awaisdev5765@gmail.com</a> · <a href="https://github.com/Awaisdev01">github.com/Awaisdev01</a>
</div>
```
```
