/**
 * SylAmbar Browser v1.0 — Shard-based JSON Document Store
 * localStorage + SylSir Browser entegrasyonu
 * Gelistirici: Mustafa SOYLU
 *
 * GELISTIRME NOTU / DEVELOPMENT NOTE:
 * Bu modul suan aktif gelistirme asamasindadir.
 * IndexedDB, Chrome Extensions Storage API ve diger
 * platform-spesifik depolama sistemlerine henuz resmi
 * entegrasyon yapilmamistir. localStorage uzerinden calisir.
 * Resmi platform entegrasyonu icin basvurular program
 * tamamlandiktan sonra yapilacaktir.
 *
 * https://github.com/mustafa-soylu-full-stack-developer/sylambar
 */

const SylAmbar = (() => {
  'use strict';

  const SHARD_SIZE  = 500;   // Shard basina max kayit
  const VER         = '1.0';

  // ── Dahili: shard anahtar olustur ───────────────────────────
  function shardKey(ns, shardNo) {
    return `sylambar:${ns}:shard_${String(shardNo).padStart(4, '0')}`;
  }

  function metaKey(ns) {
    return `sylambar:${ns}:_meta`;
  }

  // ── Meta oku/yaz ─────────────────────────────────────────────
  function metaOku(ns) {
    try {
      return JSON.parse(localStorage.getItem(metaKey(ns)) || 'null') ||
        { ns, ver: VER, shardCount: 0, kayitSayisi: 0, sifreli: false };
    } catch { return { ns, ver: VER, shardCount: 0, kayitSayisi: 0, sifreli: false }; }
  }

  function metaYaz(ns, meta) {
    localStorage.setItem(metaKey(ns), JSON.stringify(meta));
  }

  // ── Shard oku/yaz ────────────────────────────────────────────
  function shardOku(ns, shardNo) {
    try {
      return JSON.parse(localStorage.getItem(shardKey(ns, shardNo)) || '[]');
    } catch { return []; }
  }

  function shardYaz(ns, shardNo, kayitlar) {
    localStorage.setItem(shardKey(ns, shardNo), JSON.stringify(kayitlar));
  }

  // ── UUID uret ────────────────────────────────────────────────
  function uuid() {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
      (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
  }

  // ══════════════════════════════════════════════════════════════
  // TEMEL CRUD — Sifresiz
  // ══════════════════════════════════════════════════════════════

  function ekle(ns, belge) {
    const meta = metaOku(ns);
    const id   = belge._id || uuid();
    const kayit = { ...belge, _id: id, _ts: Date.now() };

    // Son shard'a yaz, dolduysa yeni shard ac
    let shardNo = meta.shardCount === 0 ? 0 : meta.shardCount - 1;
    let shard   = shardOku(ns, shardNo);

    if (shard.length >= SHARD_SIZE) {
      shardNo = meta.shardCount;
      shard   = [];
    }

    shard.push(kayit);
    shardYaz(ns, shardNo, shard);

    meta.shardCount  = Math.max(meta.shardCount, shardNo + 1);
    meta.kayitSayisi = (meta.kayitSayisi || 0) + 1;
    metaYaz(ns, meta);
    return id;
  }

  function bul(ns, filtre = {}) {
    const meta   = metaOku(ns);
    const sonuc  = [];
    const anahtarlar = Object.keys(filtre);

    for (let i = 0; i < meta.shardCount; i++) {
      const shard = shardOku(ns, i);
      for (const kayit of shard) {
        if (anahtarlar.every(k => kayit[k] === filtre[k])) {
          sonuc.push(kayit);
        }
      }
    }
    return sonuc;
  }

  function birBul(ns, filtre) {
    const meta = metaOku(ns);
    const anahtarlar = Object.keys(filtre);
    for (let i = 0; i < meta.shardCount; i++) {
      const shard = shardOku(ns, i);
      for (const kayit of shard) {
        if (anahtarlar.every(k => kayit[k] === filtre[k])) return kayit;
      }
    }
    return null;
  }

  function guncelle(ns, id, degerler) {
    const meta = metaOku(ns);
    for (let i = 0; i < meta.shardCount; i++) {
      const shard = shardOku(ns, i);
      const idx   = shard.findIndex(k => k._id === id);
      if (idx !== -1) {
        shard[idx] = { ...shard[idx], ...degerler, _id: id, _gts: Date.now() };
        shardYaz(ns, i, shard);
        return true;
      }
    }
    return false;
  }

  function sil(ns, id) {
    const meta = metaOku(ns);
    for (let i = 0; i < meta.shardCount; i++) {
      const shard    = shardOku(ns, i);
      const yeniShard = shard.filter(k => k._id !== id);
      if (yeniShard.length !== shard.length) {
        shardYaz(ns, i, yeniShard);
        meta.kayitSayisi = Math.max(0, (meta.kayitSayisi || 1) - 1);
        metaYaz(ns, meta);
        return true;
      }
    }
    return false;
  }

  function hepsiniListele(ns) {
    return bul(ns, {});
  }

  function say(ns) {
    return metaOku(ns).kayitSayisi || 0;
  }

  function temizle(ns) {
    const meta = metaOku(ns);
    for (let i = 0; i < meta.shardCount; i++) {
      localStorage.removeItem(shardKey(ns, i));
    }
    localStorage.removeItem(metaKey(ns));
  }

  // ══════════════════════════════════════════════════════════════
  // SIFRELI CRUD — SylSir Browser entegrasyonu
  // Kullanim: sifre ile sifrele/coz (PBKDF2 + AES-256-GCM)
  // ══════════════════════════════════════════════════════════════

  async function sifreliEkle(ns, belge, sifre) {
    if (!window.SylSirBrowser) throw new Error('SylSirBrowser yuklu degil');
    const json = JSON.stringify(belge);
    const sifreli = await SylSirBrowser.sifreSifrele(json, sifre);
    const meta = metaOku(ns);
    meta.sifreli = true;
    metaYaz(ns, meta);
    return ekle(ns, { _sifreli: sifreli });
  }

  async function sifreliHepsiniListele(ns, sifre) {
    if (!window.SylSirBrowser) throw new Error('SylSirBrowser yuklu degil');
    const kayitlar = hepsiniListele(ns);
    const sonuc = [];
    for (const k of kayitlar) {
      if (k._sifreli) {
        try {
          const json = await SylSirBrowser.sifreCoz(k._sifreli, sifre);
          sonuc.push({ ...JSON.parse(json), _id: k._id, _ts: k._ts });
        } catch { /* yanlis sifre veya bozuk kayit */ }
      }
    }
    return sonuc;
  }

  // ══════════════════════════════════════════════════════════════
  // OZEL: Guvenli Config Deposu
  // API key, token gibi hassas verileri sifre ile sakla
  // ══════════════════════════════════════════════════════════════

  async function configKaydet(anahtar, deger, sifre) {
    if (!window.SylSirBrowser) throw new Error('SylSirBrowser yuklu degil');
    const sifreli = await SylSirBrowser.sifreSifrele(deger, sifre);
    localStorage.setItem('sylcfg:' + anahtar, sifreli);
  }

  async function configOku(anahtar, sifre) {
    if (!window.SylSirBrowser) throw new Error('SylSirBrowser yuklu degil');
    const sifreli = localStorage.getItem('sylcfg:' + anahtar);
    if (!sifreli) return null;
    return SylSirBrowser.sifreCoz(sifreli, sifre);
  }

  // ── Public API ───────────────────────────────────────────────
  return {
    // Temel CRUD
    ekle, bul, birBul, guncelle, sil,
    hepsiniListele, say, temizle,
    // Sifreli CRUD
    sifreliEkle, sifreliHepsiniListele,
    // Config deposu
    configKaydet, configOku,
    // Meta
    meta: metaOku
  };
})();

if (typeof module !== 'undefined') module.exports = SylAmbar;
if (typeof window !== 'undefined') window.SylAmbar = SylAmbar;
