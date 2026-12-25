# Mega Zeka · Türkçe küçük modeller ailesi

Mega Zeka modellerinin tanıtım sitesi: Türkçe için belirli bir işi iyi yapmak üzere eğitilmiş, çevrimdışı çalışan, açık ve tekrarlanabilir küçük modeller.

**Canlı site:** https://pandakingpunc.github.io/megazeka-site/

Modeller: Megazeka (yazım düzeltme), Megazeka-Sayı, Megazeka-Denklem, Megazeka-Kesir, Megazeka-Dikte, Megazeka-Pi, Megazeka-Decision Flash, Megazeka-SVG ve Megazeka-Asistan. Aile özeti `src/data/family.ts`, uzman bölümleri `src/components/Chapters.tsx` dosyasında.

## Geliştirme

```bash
npm ci
npm run dev     # yerel sunucu
npm run build   # dist/index.html (tek dosya)
```

`main` dalına her push'ta GitHub Actions siteyi derleyip GitHub Pages'e yayınlar.

## Lisans

Bu sitenin kaynak kodu [MIT](LICENSE) lisansı altındadır. Model ağırlıkları ve veri kümeleri kendi depolarındaki lisanslara tabidir.

## Yazar

Mustafa Karatüm · [ORCID 0009-0006-7053-2872](https://orcid.org/0009-0006-7053-2872)
