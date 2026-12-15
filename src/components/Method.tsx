import { SevenStar } from "./primitives";

const EVIDENCE: { no: string; title: string; text: string }[] = [
  {
    no: "01",
    title: "Kod",
    text: "Eğitim, çıkarım ve değerlendirme kodu.",
  },
  {
    no: "02",
    title: "Değerlendirme kümeleri",
    text: "Ölçüm hangi sorularla yapıldı; açık.",
  },
  {
    no: "03",
    title: "Ham çıktılar",
    text: "Kaydedilmiş yanıtlar. Yalnızca özet skorlar değil.",
  },
  {
    no: "04",
    title: "Tekrar komutu",
    text: "Bir sonucu kendi makinende yeniden üretme talimatı.",
  },
];

export function Method() {
  return (
    <section id="yontem" className="method section" aria-labelledby="yontem-baslik">
      <div className="shell">
        <header className="method__head ">
          <p className="eyebrow">
            <span className="eyebrow__no">03</span>
            Yöntem
            <SevenStar className="eyebrow__star" />
          </p>
          <div className="method__head-grid">
            <h2 id="yontem-baslik" className="section-title">
              İddia değil,{" "}
              <br />
              <em>ölçüm.</em>
            </h2>
            <p className="method__lead">
              Her depoda kod, değerlendirme kümeleri, kaydedilmiş ham çıktılar ve ölçümü yeniden
              çalıştırma komutları bulunur. Bu sayfadaki sayılar da ilgili depoların
              değerlendirmelerinden olduğu gibi aktarıldı.
            </p>
          </div>
        </header>

        <ol className="evidence ">
          {EVIDENCE.map((item) => (
            <li className="evidence__item" key={item.no}>
              <span className="evidence__no" aria-hidden="true">
                {item.no}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>

        <div className="method__places ">
          <div>
            <p className="method__places-label">Eğitim</p>
            <p className="method__places-big">RTX 4060 · 8 GB</p>
            <p className="method__places-sub">ve Colab Pro L4</p>
          </div>
          <div>
            <p className="method__places-label">Çalışma</p>
            <p className="method__places-big">Yerelde.</p>
            <p className="method__places-sub">Çevrimdışı; ücretli API yok.</p>
          </div>
          <div>
            <p className="method__places-label">Kanıt</p>
            <p className="method__places-big">Açık.</p>
            <p className="method__places-sub">Kod, veri, ham çıktı, komut.</p>
          </div>
        </div>

        <p className="method__note ">
          Lisanslar uzmana göre değişiyor; her dosyanın künyesinde tek tek yazılı. Ortak payda:
          yerelde eğitildi, çevrimdışı çalışır, ölçümü tekrarlanabilir.
        </p>
      </div>
    </section>
  );
}
