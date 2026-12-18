# SylAmbar — JSON Belge Veritabani

> Non-bloating shard-based atomic JSON document store — no server required

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11%2B-blue.svg)](https://python.org)
[![SYL](https://img.shields.io/badge/language-SYL-cyan.svg)](https://github.com/mustafa-soylu-full-stack-developer/syl)
[![Live](https://img.shields.io/badge/live-GitHub%20Pages-green.svg)](https://mustafa-soylu-full-stack-developer.github.io/sylambar/)

**[Canli Site / Live Site](https://mustafa-soylu-full-stack-developer.github.io/sylambar/)** — [GitHub](https://github.com/mustafa-soylu-full-stack-developer/sylambar) — [Issues](https://github.com/mustafa-soylu-full-stack-developer/sylambar/issues)

---

## Turkce

SylAmbar, tek dosyali, atomik yazan, thread-safe, shard tabanli JSON belge deposudur. Sunucu gerekmez. AES-256-GCM sifreleme kancalari. Statik sitelerde bile gercek veritabani.

### Ozellikler

- Tek dosya JSON belge deposu (.ambar uzantisi)
- Atomik yazma: gecici dosya + rename
- Thread-safe: dosya basi threading.Lock
- Shard mimarisi: sismez, hizli
- AES-256-GCM sifreleme kancalari
- Path traversal ve uzanti guvenlik kontrolu
- 128 MB maksimum dosya limiti

### Kurulum

```bash
git clone https://github.com/mustafa-soylu-full-stack-developer/sylambar.git
cd sylambar
pip install cryptography  # sifreleme icin

# Kullanim:
from syl.ambar import SylAmbarMotoru
db = SylAmbarMotoru("veri.ambar", root=Path.cwd())
db.insert("tablo", {"ad": "Mustafa", "sehir": "Istanbul"})
sonuc = db.find("tablo", {"sehir": "Istanbul"})
db.update("tablo", {"ad": "Mustafa"}, {"puan": 100})
db.delete("tablo", {"ad": "Test"})
```

---

## English

SylAmbar is a single-file, atomic-writing, thread-safe, shard-based JSON document store. No server required. AES-256-GCM encryption hooks. Real database even on static sites.

### Features

- Single-file JSON document store (.ambar extension)
- Atomic writes: temp file + rename
- Thread-safe: threading.Lock per file
- Shard architecture: non-bloating, fast
- AES-256-GCM encryption hooks
- Path traversal and extension security checks
- 128 MB maximum file limit

---

## SYL Ekosistemi

Bu proje SYL programlama dili ekosistemi ile geliştirilmiştir.

| Modül | Aciklama |
|-------|----------|
| [SYL](https://github.com/mustafa-soylu-full-stack-developer/syl) | Iki dilli programlama dili (TR/EN) |
| [SylSir v2](https://github.com/mustafa-soylu-full-stack-developer/sylsir) | RSA-4096 + AES-256-GCM sifreleme |
| [SylDamga v2](https://github.com/mustafa-soylu-full-stack-developer/syldamga) | QR kod, steganografi, Orhun |
| [SylAmbar](https://github.com/mustafa-soylu-full-stack-developer/sylambar) | JSON belge veritabani |
| [SylOz](https://github.com/mustafa-soylu-full-stack-developer/syloz) | SHA-256/512/BLAKE2b ozet motoru |
| [SylGor](https://github.com/mustafa-soylu-full-stack-developer/sylgor) | .syl → HTML5 donusturucu |

---

## PWA — Cihazina Yukle / Install on Device

| Platform | Steps |
|----------|-------|
| Android | Chrome → menu → Add to Home Screen |
| iPhone/iPad | Safari → Share → Add to Home Screen |
| Windows/Mac | Chrome/Edge → address bar icon → Install |

Internetsiz calisir · Reklam yok · Veri toplanmaz · MIT lisansi

---

## Katki / Contributing

- [Oneri Gonder / Suggest an improvement](https://github.com/mustafa-soylu-full-stack-developer/sylambar/issues/new?template=suggestion.md)
- [Hata Bildir / Report a bug](https://github.com/mustafa-soylu-full-stack-developer/sylambar/issues/new?template=bug_report.md)
- Pull Request: `main` branch'ine gonderin, CI gecmeli

---

## Iletisim / Contact

[![GitHub](https://img.shields.io/badge/GitHub-mustafa-soylu-full-stack-developer-black.svg?logo=github)](https://github.com/mustafa-soylu-full-stack-developer)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mustafa%20SOYLU-0077B5.svg?logo=linkedin)](https://www.linkedin.com/in/mustafa-soylu-full-stack-developer/)
[![X](https://img.shields.io/badge/X-mustafasoylu-black.svg?logo=x)](https://x.com/mustafasoylu)

---

<sub>Mustafa SOYLU tarafindan insanlik adina ucretsiz gelistirilmistir. / Developed free of charge by Mustafa SOYLU for the benefit of everyone.</sub>


---

## Browser / Tarayici Modulu

**[`src/browser/sylambar.browser.js`](src/browser/sylambar.browser.js)**

localStorage uzerinde shard tabanli JSON belge deposu.
SylSir Browser ile tam entegre — sifirli veri depolama destegi.

```html
<script src="sylsir.browser.js"></script>
<script src="sylambar.browser.js"></script>
<script>
  // Kullanici kaydet (sifresiz)
  const id = SylAmbar.ekle('kullanicilar', {
    email: 'user@site.com',
    ad: 'Ali'
  });

  // Ara
  const user = SylAmbar.birBul('kullanicilar', { email: 'user@site.com' });

  // API key'i sifre ile guvende sakla
  await SylAmbar.configKaydet('resend_key', 're_xxx...', 'masterSifre123');
  const key = await SylAmbar.configOku('resend_key', 'masterSifre123');

  // Sifreli belge ekle
  await SylAmbar.sifreliEkle('gizli_notlar', { not: 'onemli veri' }, 'sifre');
</script>
```

### Gelistirme Notu

> Bu modul **aktif gelistirme asamasindadir**.
> IndexedDB, Chrome Extensions Storage API ve diger platform depolama
> sistemlerine henuz resmi entegrasyon yapilmamistir.
> **localStorage** uzerinden calisir, tum modern tarayicilarda desteklenir.
> Resmi platform entegrasyonu icin basvurular program
> tamamlandiktan sonra yapilacaktir.
