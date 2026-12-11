# 🗄 SylAmbar — JSON Document Database

[![License](https://img.shields.io/badge/license-MIT-green)](#) [![Thread-Safe](https://img.shields.io/badge/thread--safe-yes-green)](#) [![Python](https://img.shields.io/badge/python-3.11%2B-blue)](#)

> **[🌐 Canlı Site / Live Site](https://mustafa-soylu-full-stack-developer.github.io/sylambar/)** · [GitHub](https://github.com/mustafa-soylu-full-stack-developer/sylambar) · [Issues](https://github.com/mustafa-soylu-full-stack-developer/sylambar/issues)

---

## Türkçe

Şişmeyen, shard tabanlı, atomik yazan, thread-safe JSON belge deposu. Sunucu gerektirmez.

### Özellikler

- Tek dosya JSON belge deposu (.ambar uzantısı)
- Atomik yazma (geçici dosya + rename)
- Thread-safe (dosya başına threading.Lock)
- Shard mimarisi — şişmeyen veri depolama
- AES-256-GCM şifreleme kancaları
- Path traversal ve uzantı güvenlik kontrolü

### Kurulum / Kullanım

```bash
from syl.ambar import SylAmbarMotoru
db = SylAmbarMotoru('data.ambar', root=Path.cwd())
db.insert('tablo', {'key': 'value'})
```

---

## English

Non-bloating, shard-based, atomically-writing, thread-safe JSON document store. No server required.

### Features

- Single-file JSON document store (.ambar extension)
- Atomic writes (temp file + rename)
- Thread-safe (threading.Lock per file)
- Shard architecture — non-bloating storage
- AES-256-GCM encryption hooks
- Path traversal and extension security checks

### Quick Start

```bash
from syl.ambar import SylAmbarMotoru
db = SylAmbarMotoru('data.ambar', root=Path.cwd())
db.insert('tablo', {'key': 'value'})
```

---

## 📱 PWA — Cihazına Yükle / Install on Device

| Platform | Adımlar |
|----------|---------|
| 🤖 Android | Chrome → ⋮ → Ana ekrana ekle |
| 🍎 iPhone/iPad | Safari → Paylaş ↑ → Ana Ekrana Ekle |
| 💻 Windows/Mac | Chrome/Edge → ⊕ adres çubuğu → Yükle |

İnternetsiz çalışır · Reklam yok · Veri toplanmaz · MIT lisansı

---

## 🤝 Katkı / Contributing

Öneri, hata bildirimi veya katkı için:

- **[💡 Öneri Gönder / Suggest an improvement](https://github.com/mustafa-soylu-full-stack-developer/sylambar/issues/new?template=suggestion.md)**
- **[🐛 Hata Bildir / Report a bug](https://github.com/mustafa-soylu-full-stack-developer/sylambar/issues/new?template=bug_report.md)**
- Pull Request: `main` branch'ine gönderin, CI geçmeli

---

## 📬 İletişim / Contact

[![GitHub](https://img.shields.io/badge/GitHub-mustafa--soylu--full--stack--developer-black?logo=github)](https://github.com/mustafa-soylu-full-stack-developer)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mustafa%20SOYLU-0077B5?logo=linkedin)](https://www.linkedin.com/in/mustafa-soylu-full-stack-developer/)
[![X](https://img.shields.io/badge/X-mustafasoylu-black?logo=x)](https://x.com/mustafasoylu)

---

<sub>Mustafa SOYLU tarafından insanlık adına ücretsiz geliştirilmiştir. / Developed free of charge by Mustafa SOYLU for the benefit of everyone.</sub>
