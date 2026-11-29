# 🗄️ sylambar — Local Datastore

> **Zlib-compressed JSON · CRUD · Thread-safe · Python · MIT**

Lightweight offline-first local datastore using zlib-compressed JSON files.

## 🌐 Live Site

**[mustafa-soylu-full-stack-developer.github.io/sylambar](https://mustafa-soylu-full-stack-developer.github.io/sylambar/)**

## 💡 Quick API

```python
from sylambar import Store

store = Store("mydata")
store.set("user:1", {"name": "Mustafa", "role": "developer"})
record = store.get("user:1")
store.update("user:1", {"role": "architect"})
store.delete("user:1")
```

## ✨ Features
- 60-80% smaller than raw JSON (zlib compression)
- Full CRUD operations
- Thread-safe with file-level locking
- Atomic writes (no data corruption on crash)
- Zero external dependencies (Python stdlib only)
- MIT License

## 👤 Developer
**Mustafa SOYLU**
[![GitHub](https://img.shields.io/badge/GitHub-mustafa-soylu-full-stack-developer-black?style=flat&logo=github)](https://github.com/mustafa-soylu-full-stack-developer)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mustafa%20SOYLU-0077B5?style=flat&logo=linkedin)](https://www.linkedin.com/in/mustafa-soylu-full-stack-developer/)
[![X](https://img.shields.io/badge/X-mustafasoylu-000?style=flat&logo=x)](https://x.com/mustafasoylu)

---
> *Technology should serve people, not exploit them.* · Built for humanity. Free forever.
