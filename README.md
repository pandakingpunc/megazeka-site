# Mega Zeka · Türkçe küçük modeller ailesi

Mega Zeka modellerinin tanıtım sitesi: Türkçe için belirli bir işi iyi yapmak üzere eğitilmiş, çevrimdışı çalışan, açık ve tekrarlanabilir küçük modeller.

**Canlı site:** https://pandakingpunc.github.io/megazeka-site/

Modeller: Megazeka (yazım düzeltme), Megazeka-Sayı, Megazeka-Denklem, Megazeka-Kesir, Megazeka-Dikte, Megazeka-Pi, Megazeka-SVG ve Megazeka-Asistan. Aile özeti `src/data/family.ts`, uzman bölümleri `src/components/Chapters.tsx` dosyasında.

## Geliştirme

```bash
npm ci
npm run dev     # yerel sunucu
npm run build   # dist/index.html (tek dosya)
```

`main` dalına her push'ta GitHub Actions siteyi derleyip GitHub Pages'e yayınlar.

## Yazar

Mustafa Karatüm
