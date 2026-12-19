const EVIDENCE = [
  {
    no: "01",
    title: "Kod",
    text: "Eğitim, çıkarım ve değerlendirme kodu her depoda açık.",
  },
  {
    no: "02",
    title: "Değerlendirme kümeleri",
    text: "Ölçümün hangi sorularla yapıldığı birebir incelenebilir.",
  },
  {
    no: "03",
    title: "Ham çıktılar",
    text: "Yalnızca özet skorlar değil, kaydedilmiş tam yanıtlar da paylaşılır.",
  },
  {
    no: "04",
    title: "Tekrar komutu",
    text: "Her sonucu kendi makinenizde yeniden üretme talimatı yazılıdır.",
  },
];

export function Method() {
  return (
    <section id="yontem" className="docs-section" aria-labelledby="yontem-baslik">
      <header className="docs-section__header">
        <h2 id="yontem-baslik" className="docs-section__title">
          İddia değil, ölçüm.
        </h2>
        <p className="docs-section__lead">
          Her depoda kod, değerlendirme kümeleri, kaydedilmiş ham çıktılar ve ölçümü yeniden
          çalıştırma komutları bulunur. Bu sayfadaki sayılar da ilgili depoların
          değerlendirmelerinden olduğu gibi aktarıldı.
        </p>
      </header>

      <ol className="evidence-grid">
        {EVIDENCE.map((item) => (
          <li className="evidence-card" key={item.no}>
            <span className="evidence-card__no">{item.no}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>

      <div className="summary-trio">
        <div className="summary-cell">
          <p className="summary-cell__label">Eğitim</p>
          <p className="summary-cell__value">RTX 4060 · 8 GB ve Colab Pro L4</p>
          <p className="summary-cell__desc">Büyük veri merkezi kümeleri olmadan, tüketici donanımıyla.</p>
        </div>
        <div className="summary-cell">
          <p className="summary-cell__label">Çalışma</p>
          <p className="summary-cell__value">Yerelde ve çevrimdışı</p>
          <p className="summary-cell__desc">Ağırlıkları indirdikten sonra ücretli API bağlantısı yok.</p>
        </div>
        <div className="summary-cell">
          <p className="summary-cell__label">Lisanslar</p>
          <p className="summary-cell__value">Kod MIT · Veri/ağırlık modele göre</p>
          <p className="summary-cell__desc">Her uzmanın lisans ayrıntısı kendi künyesinde yazılıdır.</p>
        </div>
      </div>

      <div id="limitler" className="callout callout--warn" style={{ marginTop: 22 }}>
        <h3 className="callout__title">Limitler &amp; Başarısız Deneyler</h3>
        <ul className="callout__list">
          <li>
            <strong>Megazeka-SVG (v1.2 beta):</strong> 50 test görselinde ön plan IoU{" "}
            <strong>0,30</strong>’da kaldı, yazıdan SVG’de taban modelin gerisinde. Hedefe
            ulaşılamadığı için kaynak ayrılmıyor; yine de tüm kod ve v1.3 GRPO hazırlığı açık.
          </li>
          <li>
            <strong>İstatistiksel şeffaflık:</strong> Megazeka v3.2 → v4 farkının gürültü
            sınırında olduğu (<code>p=0,18</code>; v5’te <code>p=5,5e-15</code> ile aşıldı),
            Denklem’de sağlamaya körü körüne güvenilmemesi gerektiği ve Dikte’de 150 kelime sınırı
            her uzmanın dosyasında açıkça yazılıdır.
          </li>
        </ul>
      </div>
    </section>
  );
}
