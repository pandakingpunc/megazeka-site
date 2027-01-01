import type { ReactNode } from "react";
import { FAMILY, type FamilyMember } from "@/data/family";
import { ArrowUpRightIcon } from "./Icons";

const [MEGAZEKA, SAYI, DENKLEM, KESIR, DIKTE, PI, DECISION, DECISION_PRO, BASE_TERS, LATEX, LEAN, SVG] = FAMILY;

function DossierHeader({
  member,
  tagline,
}: {
  member: FamilyMember;
  tagline: string;
}) {
  return (
    <header className="dossier__head">
      <div className="dossier__title-group">
        <div className="dossier__title-row">
          <span className="dossier__no">
            {member.no} / {String(FAMILY.length).padStart(2, "0")}
          </span>
          <h3 id={`${member.id}-baslik`} className="dossier__title">
            {member.displayName}
          </h3>
          <span className="version-pill">{member.version}</span>
          <span
            className={`status-badge ${
              member.status === "stable" ? "status-badge--stable" : "status-badge--beta"
            }`}
          >
            {member.statusLabel}
          </span>
        </div>
        <p className="dossier__tagline">{tagline}</p>
      </div>

      <ul className="dossier__links" aria-label={`${member.displayName} bağlantıları`}>
        {member.primaryLinks.map((link) => (
          <li key={link.href}>
            <a
              className="repo-chip"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{link.label}</span>
              <ArrowUpRightIcon size={12} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

function DocsTable({
  caption,
  head,
  rows,
  highlightCol,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  highlightCol?: number;
}) {
  return (
    <div className="docs-table-wrap">
      <table className="docs-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((col, idx) => (
              <th key={idx} scope="col">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) =>
                cIdx === 0 ? (
                  <th key={cIdx} scope="row" style={{ fontWeight: 500, color: "var(--ink)" }}>
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cIdx}
                    className={highlightCol === cIdx ? "docs-table__metric" : undefined}
                  >
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FactGrid({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="fact-grid">
      {items.map(([k, v]) => (
        <div className="fact-row" key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Fraction({ num, den, label }: { num: string; den: string; label: string }) {
  return (
    <span className="frac" role="math" aria-label={label}>
      <span className="frac__num" aria-hidden="true">
        {num}
      </span>
      <span className="frac__den" aria-hidden="true">
        {den}
      </span>
    </span>
  );
}

/* ==================================================================
   01 · Megazeka
================================================================== */

function ModelMegazeka() {
  const m = MEGAZEKA;
  const corrections: [string, string][] = [
    ["gidicem", "gideceğim"],
    ["yanlız", "yalnız"],
    ["Ankaraya", "Ankara’ya"],
    ["kılavyeyi evde unuttum", "klavyeyi evde unuttum"],
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Gidicem’i gideceğime çeviren küçük bir titizlik."
      />

      <div className="dossier__prose">
        <p>
          Megazeka, Türkçe metinlerdeki yazım yanlışlarını, fonetik hataları ve konuşma diline
          kaymış yazımları düzeltir: “gidicem” → “gideceğim”, “yanlız” → “yalnız”, “Ankaraya” →
          “Ankara’ya”.
        </p>
        <p>
          Bayt düzeyinde çalışan ByT5, Türkçe eklerdeki hataları da yakalar. Model, çevrimdışı
          çalışan bir Tkinter masaüstü arayüzüyle ve <code>llama.cpp</code> uyumlu bayt-birebir{" "}
          <code>GGUF</code> paketleriyle gelir. Eğitim amaçlı küçük bir deneydir; kusursuz bir
          yazım denetleyicisi değildir.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Düzeltme provası</span>
            <span className="panel-label__aside">konuşma dili &amp; fonetik → yazı dili</span>
          </div>
          <ol className="io-list">
            {corrections.map(([wrong, right]) => (
              <li className="io-row" key={wrong}>
                <span className="io-in">{wrong}</span>
                <span className="io-arrow" aria-hidden="true">
                  →
                </span>
                <span className="io-out">{right}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>v5 ne değiştirdi?</span>
            <span className="panel-label__aside">v4 → v5 + sözlük</span>
          </div>
          <p className="metric-stat">
            +8,3 <span>puan</span>
          </p>
          <p className="metric-desc">
            Taban <code>google/byt5-base</code> korunup veri 3,2 kat büyütüldü (226.789 fonetik ve
            modern Türkçe çift) ve LoRA <code>r=64</code> kapasitesine çıkarıldı. Colab Pro L4’te
            17.718 adımda eğitildi; donmuş testte tam eşleşme %79,3’ten %87,6’ya,{" "}
            <code>--dictionary</code> katmanıyla %88,2’ye (WER %2,98) sıçradı.
          </p>
          <div
            role="img"
            aria-label="Eğitilen parametre oranı: 43.057.152 / 624.710.400, yaklaşık yüzde 6,9."
          >
            <div className="meter-meta">
              <span>Eğitilen parametre (LoRA r=64)</span>
              <span>43.057.152 / 624.710.400 (≈ %6,9)</span>
            </div>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: "7%" }} />
            </div>
          </div>
        </div>
      </div>

      <DocsTable
        caption="Megazeka yazım düzeltme sonuçları: v3.2, v4, v5 ve v5 + sözlük karşılaştırması."
        head={["Küme", "v3.2", "v4", "v5", "v5 + sözlük"]}
        highlightCol={4}
        rows={[
          ["Donmuş test tam eşleşme (1.128)", "%78,1", "%79,3", "%87,6", "%88,2"],
          ["Donmuş test düzenleme F1", "0,909", "0,907", "0,946", "0,948"],
          ["Donmuş test WER ↓", "%5,87", "%5,67", "%3,21", "%2,98"],
          ["challenge3 (84)", "59", "73", "79", "79"],
          ["challenge4 (90)", "30", "62", "70", "82"],
          ["challenge5 — kör (70)", "—", "44", "59", "64"],
          ["challenge6 — yeni kör (80)", "—", "53", "76", "78"],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Türkçe yazım düzeltme"],
            [
              "Taban model",
              <>
                <code>google/byt5-base</code> + LoRA (r=64) · GGUF
              </>,
            ],
            ["Sürüm", "v5"],
            ["Çalıştırma", "Tkinter (çevrimdışı) · llama.cpp GGUF (F16 / Q8_0 / Q4_K_M)"],
            ["Lisans", "Kod MIT · v5 ağırlık/GGUF/veri CC BY-NC-SA 4.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              v4’teki sözlük ve marka kusurları (<code>asensörü → sensörü</code>,{" "}
              <code>Netflix → Netfliz</code>) giderildi; yine de iki düzenlemelik veya çözümleyicinin
              geçerli saydığı birkaç sözcük (<code>mesala</code>, <code>sitili</code>,{" "}
              <code>profitörol</code>) kaçabiliyor.
            </li>
            <li>
              Kör <code>challenge5</code>’teki 6 başarısızlığın 2’si, modelin küçük harfli test
              hedefini doğru marka yazımına çevirmesi (<code>Whatsapp → WhatsApp</code>,{" "}
              <code>github → GitHub</code>).
            </li>
            <li>
              Donmuş testte temiz cümle bozma 282 temiz cümlede 6’dan 8’e (%2,8) çıktı.
            </li>
            <li>
              v4 → v5 sıçraması istatistiksel olarak çok anlamlı: donmuş test{" "}
              <code>p = 5,5e-15</code> (117 kazanç / 26 kayıp), yeni kör <code>challenge6</code>{" "}
              <code>p = 1,9e-6</code> (20 kazanç / 0 kayıp).
            </li>
          </ul>
          <p className="callout__note">
            Eski sürümler: <code>revision="v4"</code> … <code>"v1"</code>
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   02 · Megazeka-Sayı
================================================================== */

function ModelSayi() {
  const m = SAYI;
  const itnRows: [string, string][] = [
    ["toplam bin iki yüz elli lira elli kuruş", "toplam 1.250,50 TL"],
    ["merkez bankası politika faizini yüzde kırk iki virgül beşe çekti", "merkez bankası politika faizini %42,5’e çekti"],
    ["saat sekiz saat sekiz buçukta orada olurum", "saat 8 saat 8.30’da orada olurum"],
    ["kahvaltıyı yediyi çeyrek geçe yaptık", "kahvaltıyı 7’yi çeyrek geçe yaptık"],
    ["akşam yemeğini yedi / bu iş dört dörtlük oldu", "değişmez"],
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Yedi’nin sayı mı, fiil mi olduğunu bağlamdan çıkarır."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Sayı, ses tanıma sistemlerinin sözle yazdığı sayıları TDK kurallarına uygun rakam
          biçimine çevirir; sayı olmayan metne dokunmamaya çalışır. v4.0 ile finans, teknoloji,
          Whisper konuşma tekrarları, kelime-içi sayı tuzakları ve 691 atasözü/deyim kapsama alındı;
          bayt-birebir <code>llama.cpp</code> GGUF paketleri eklendi.
        </p>
        <p>
          Asıl zorluk bağlamı ayırt etmek: “yedi” hem sayı hem fiil olabilir, “ona” hem 10 hem
          zamir, “kahvaltı” içinde “altı” geçer. Bağlama bakmayan bir kural sistemi “yemeğini 7”
          yazar.
        </p>
      </div>

      <div className="context-pair">
        <div className="context-card">
          <span className="context-card__k">Sayı</span>
          <p className="context-card__v">7</p>
          <p className="context-card__q">“toplam yedi lira” → 7 TL</p>
        </div>
        <div className="context-card">
          <span className="context-card__k">Fiil (korunur)</span>
          <p className="context-card__v">yedi</p>
          <p className="context-card__q">“akşam yemeğini yedi” → değişmez</p>
        </div>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Sözden rakama (ITN)</span>
            <span className="panel-label__aside">gelen → çıkan</span>
          </div>
          <ul className="io-list">
            {itnRows.map(([input, output]) => (
              <li className="io-row" key={input}>
                <span className="io-in">{input}</span>
                <span className="io-arrow" aria-hidden="true">
                  →
                </span>
                <span className="io-out">{output}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>v4.0 ne değiştirdi?</span>
            <span className="panel-label__aside">v3.0 → v4.0 · yeni kör küme</span>
          </div>
          <p className="metric-stat">
            +13,1 <span>puan</span>
          </p>
          <p className="metric-desc">
            Veri 242.293 çifte, LoRA <code>r=64</code> kapasitesine çıkarıldı. Yeni kör{" "}
            <code>challenge4</code> (160 modern/ASR/tuzak) kümesinde doğruluk %83,1’den{" "}
            <strong>%96,25</strong>’e sıçradı; yanlış dönüşüm oranı <strong>%19,1’den %4,3’e</strong>{" "}
            (4,4×) indi.
          </p>
          <ul className="callout__list">
            <li>
              <strong>773/796 (%97,1)</strong> — dört gerçek Common Voice kümesinin toplamı (v3.0: 763/796).
            </li>
            <li>
              <strong>233/233 (%100)</strong> — <code>challenge1..3</code> kümelerinde sıfır hata.
            </li>
            <li>
              <strong>20/20</strong> — <code>F16 / Q8_0 / Q4_K_M</code> GGUF paketleri <code>llama-completion</code> ile bayt-birebir doğrulandı.
            </li>
          </ul>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-Sayı sonuçları: v2.5, v3.0 ve v4.0 karşılaştırması (koruma filtresiyle)."
        head={["Küme", "v2.5", "v3.0", "v4.0"]}
        highlightCol={3}
        rows={[
          ["challenge4 — yeni kör modern/ASR (160)", "—", "%83,12 (yd %19,1)", "%96,25 (yd %4,3)"],
          ["gercek4 — yeni kör Common Voice (169)", "—", "%95,27 (yd %3,9)", "%96,45 (yd %2,6)"],
          ["Gerçek 1–3 toplamı (627)", "590 (%94,1)", "602 (%96,0)", "610 (%97,3)"],
          ["challenge1..3 toplamı (233)", "224 (%96,1)", "227 (%97,4)", "233 (%100,0)"],
          ["test-v2 / test-v3 (1.400 / 5.494)", "%97,7 / %97,6", "%98,9 / %98,9", "%99,93 / %99,47"],
          ["test-v4 — yeni ayrık test (3.800)", "—", "—", "%99,16 (CER %0,10)"],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Sözle yazılmış sayıları rakama çevirme (ITN)"],
            [
              "Taban model",
              <>
                <code>google/byt5-base</code> + LoRA (r=64) · GGUF
              </>,
            ],
            ["Sürüm", "v4.0"],
            ["Veri", "242.293 eğitim · 10.054 doğrulama · 3.800 test-v4"],
            ["Eğitim", "18.930 adım (2,5 epoch); Colab Pro L4’te 162,7 dk"],
            ["Çalıştırma", "Python + koru() filtresi · llama.cpp GGUF (F16 / Q8_0 / Q4_K_M)"],
            ["Lisans", "Kod MIT · v4.0 ağırlık/GGUF/veri CC BY-NC-SA 4.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              v3.0’daki bilinen hataların çoğu (<code>dört dörtlük</code>, <code>elmayı yedi</code>,{" "}
              <code>bir kilo</code>, <code>bir buçuk ay</code>, <code>Kahvaltıyı altıyı</code>,{" "}
              <code>saat sekiz saat sekiz buçukta</code>) düzeldi.
            </li>
            <li>
              Emir <code>bin</code> hemen ardından sıra sayısı geldiğinde birleşebiliyor (
              <code>asansöre bin dördüncü kata</code> → <code>1.004. kata</code>).
            </li>
            <li>
              Eğitimde hiç geçmeyen birkaç atasözü/halk takvimi sözü ve 3+ kez ardışık tekrarlanan
              uzun kodlar hâlâ hata üretebiliyor (koruma filtresi bozuk kodu girdiye döndürür).
            </li>
          </ul>
          <p className="callout__note">
            Eski sürümler: <code>revision="v3.0"</code> … <code>"v1.0"</code>
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   03 · Megazeka-Denklem
================================================================== */

function ModelDenklem() {
  const m = DENKLEM;

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Bilineni yerine koyar, bilinmeyeni bulur."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Denklem, bir bilinmeyenli birinci dereceden denklemleri Türkçe ve adım adım
          çözer. Her çözüm aynı sırayı izler: denklem → numaralı adımlar (ara hesaplar görünür) →
          bilinmeyeni yerine koyarak sağlama → sonuç.
        </p>
        <p>
          Bazen soru bir cümlenin içine karışır: <code>bunu çözer misin 3(x+53)=4(x+62)</code>.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Biçim örneği</span>
            <span className="panel-label__aside">3(x+53) = 4(x+62)</span>
          </div>
          <ol className="step-list">
            <li className="step-item">
              <span className="step-item__no">01</span>
              <span>
                Parantezleri dağıt: <code className="mono">3x + 159 = 4x + 248</code>
              </span>
            </li>
            <li className="step-item">
              <span className="step-item__no">02</span>
              <span>
                Bilinmeyenleri bir tarafa, sayıları öbür tarafa:{" "}
                <code className="mono">3x − 4x = 248 − 159</code>
              </span>
            </li>
            <li className="step-item">
              <span className="step-item__no">03</span>
              <span>
                Sadeleştir: <code className="mono">−x = 89</code>
              </span>
            </li>
            <li className="step-item">
              <span className="step-item__no">04</span>
              <span>
                Sonuç: <code className="mono">x = −89</code>
              </span>
            </li>
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Sağlama kontrolü</span>
            <span className="panel-label__aside">yerine koyma</span>
          </div>
          <p className="metric-stat">x = −89</p>
          <p className="metric-desc">
            <code>x = −89</code> için sol taraf <code>3·(−36) = −108</code>, sağ taraf{" "}
            <code>4·(−27) = −108</code>. Eşit.
          </p>
          <p className="callout__note">
            Buradaki adımlar, anlatılan çözüm sırasını göstermek için burada çözüldü.
          </p>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-Denklem sonuçları: ilk deneme ve v1.0 karşılaştırması."
        head={["Küme", "İlk deneme", "v1.0"]}
        highlightCol={2}
        rows={[
          ["Test A: 500 denklem", "497/500", "498/500"],
          ["Test A: sağlama hesabı doğru", "%90,4", "%97,3"],
          ["Test B: 600 denklem (yeni tipler, sözel)", "—", "600/600"],
          ["Elle yazılmış 24 dağılım dışı soru", "22/24", "24/24"],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Birinci dereceden denklemleri Türkçe, adım adım çözme"],
            [
              "Taban model",
              <>
                <code>Qwen2.5-1.5B-Instruct</code> (4-bit, Unsloth) + LoRA
              </>,
            ],
            ["Sürüm", "v1.0"],
            ["Eğitim", "RTX 4060’ta yaklaşık 65 dk"],
            ["Lisans", "Kod MIT; adaptör Apache-2.0; veri CC0-1.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              <strong>Sağlamaya körü körüne güvenmeyin.</strong> Model zor bir hesapta yanılınca da
              sağlamayı “çözüm doğru” diye bitirebiliyor.
            </li>
            <li>Sağlama hatalarının çoğu kesirli cevaplarda çıkıyor.</li>
            <li>Veri tek bir anlatım kalıbından üretildi.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   04 · Megazeka-Kesir
================================================================== */

function ModelKesir() {
  const m = KESIR;

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Ortak paydayı anlatır, işlemi bitirir."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Kesir, kesir işlemlerini ve sözel kesir problemlerini Türkçe, adım adım çözer.
          Modele <code>3/4+1/2</code> yazdığınızda ortak paydayı Türkçe anlatır, ara işlemleri
          gösterir ve <strong>Sonuç: 5/4</strong> satırıyla bitirir.
        </p>
        <p>
          “Beşte üç kilo yoğurdun yarısı kaç kilo?” gibi sözel problemlerde önce sözcükleri kesre,
          sonra soruyu işleme çevirir.
        </p>
      </div>

      <div className="fraction-strip">
        <Fraction num="3" den="4" label="üç bölü dört" />
        <span>+</span>
        <Fraction num="1" den="2" label="bir bölü iki" />
        <span className="io-arrow" aria-hidden="true">
          →
        </span>
        <Fraction num="5" den="4" label="beş bölü dört" />
        <span style={{ marginLeft: "auto", fontSize: "13px", color: "var(--ink-secondary)" }}>
          Sonuç: <strong style={{ color: "var(--ink)" }}>5/4</strong>
        </span>
      </div>

      <div className="dossier__grid">
        <DocsTable
          caption="Megazeka-Kesir v2.0 örnek soruları ve son değerleri."
          head={["v2.0 kör sınav sorusu", "Son değer"]}
          highlightCol={1}
          rows={[
            ["(7/18+11/24)*8/19=?", "61/171"],
            ["−19∕24 __ −25∕32 boşluğu doldur.", "<"],
            ["Eksi iki tam yirmide on biri bileşik kesir olarak nasıl yazıyoruz?", "-51/20"],
            [
              "Bir buçuk metrelik telin dokuzda dördü maket köprüye gidecekmiş. Makete ayrılan tel kaç metre tutar?",
              "2/3",
            ],
          ]}
        />

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Kör sınav sonuçları</span>
            <span className="panel-label__aside">v2.0 vs v1.0</span>
          </div>
          <p className="metric-stat">
            %99,2 <span>(119 / 120)</span>
          </p>
          <p className="metric-desc">
            Yeni 120 soruluk kör sınavda 119 doğru son değer (v1.0: 103/120).
          </p>
          <ul className="callout__list">
            <li>
              <strong>112/113</strong> — eğitimdeki işlem yapılarıyla çakışan 7 soru çıkarılınca
              (v1.0 Qwen2.5-1.5B: 97/113).
            </li>
            <li>
              <strong>115/120 (%95,8)</strong> — önceki 120 soruluk kör sınavda (v1.0: 103/120).
            </li>
            <li>
              <strong>24/24</strong> — yalnız sembollü sorularda; iki sınavda Türkçe dışı yanıt 0.
            </li>
            <li>
              <strong>14 → 1</strong> — yeni sınavda yanlış ara eşitlik (önceki sınavda 20 → 2).
            </li>
          </ul>
        </div>
      </div>

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Kesir işlemleri ve sözel kesir problemleri"],
            [
              "Taban model",
              <>
                <code>unsloth/Qwen3.5-4B</code> (4-bit) + QLoRA
              </>,
            ],
            ["Sürüm", "v2.0"],
            ["Eğitim", "18.000 örnek × 2 geçiş; r=16, alfa=32; Colab Pro L4’te yaklaşık 3 sa"],
            ["Lisans", "Kod MIT; adaptör Apache-2.0; veri CC0-1.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dikkat</h4>
          <ul className="callout__list">
            <li>
              İki kör sınavdaki 240 sorunun <strong>6’sında</strong> yanlış son değer verildi; dördü
              sözel problemde yanlış işlem seçimi (ör. bölmeyi ters kurma).
            </li>
            <li>
              Yanlış ara eşitlik yeni sınavda 1, önceki sınavda 2 yanıta indi; yine de öğrenciye
              örnek gösterirken işlemi ve ara satırları kontrol edin.
            </li>
          </ul>
          <p className="callout__note">
            Önceki sürüm: <code>revision="v1.0"</code> (Qwen2.5-1.5B, 103/120)
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   05 · Megazeka-Dikte
================================================================== */

function ModelDikte() {
  const m = DIKTE;
  const dictations: { raw: string; clean: string; note?: string }[] = [
    {
      raw: "raporu müdüre gönderdim bir de muhasebeye kopya atayım diyecektim ama boş ver onu sil",
      clean: "Raporu müdüre gönderdim.",
    },
    {
      raw: "kul- kullanma kılavuzunu bul- bulamadım da internetten bak- bakacağım",
      clean: "Kullanma kılavuzunu bulamadım da internetten bakacağım.",
    },
    {
      raw: "kodları gitapa attım verçelde otomatik yayınlandı",
      note: "not: Vercel, GitHub",
      clean: "Kodları GitHub’a attım, Vercel’de otomatik yayınlandı.",
    },
  ];

  const werRows = [
    { label: "kor1", value: 0.07, shown: "0,070" },
    { label: "kor2", value: 0.073, shown: "0,073" },
    { label: "kor2 · kendini düzeltme", value: 0.136, shown: "0,136" },
    { label: "v1.6 · sentetik test", value: 0.013, shown: "0,013" },
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Dağınık konuşmayı temiz bir cümleye indirir."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Dikte, Whisper ve Windows dikte gibi araçların ürettiği ham metindeki dolgu
          sözlerini (“ıı”, “şey”, “yani”), takılmaları, tekrarları ve yarım kalan kelimeleri
          temizler.
        </p>
        <p>
          Konuşan “yok”, “pardon”, “boş ver onu sil” diyerek fikrini değiştirdiğinde son kararı
          bırakır. Kullanıcı notuyla yanlış duyulan adların doğru yazımını öğretebilirsiniz: “Klod
          Kod dersem Claude Code”.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Dikte provası</span>
            <span className="panel-label__aside">söylenen → v1.6 çıktısı</span>
          </div>
          <ol className="io-list">
            {dictations.map((row, idx) => (
              <li className="io-row io-row--stacked" key={idx}>
                <div className="io-in">
                  <span className="io-tag">söylenen</span>
                  {row.raw}
                  {row.note ? ` (${row.note})` : ""}
                </div>
                <div className="io-out">
                  <span className="io-tag" style={{ color: "var(--accent-strong)" }}>
                    v1.6 →
                  </span>
                  {row.clean}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Kelime hata oranı (WER)</span>
            <span className="panel-label__aside">düşük olan iyi</span>
          </div>
          <p className="metric-stat">
            0,073 <span>kor2</span>
          </p>
          <ul className="wer-list">
            {werRows.map((row) => (
              <li className="wer-row" key={row.label}>
                <span className="wer-row__label">{row.label}</span>
                <span className="wer-row__bar" aria-hidden="true">
                  <span
                    className="wer-row__fill"
                    style={{ width: `${Math.min(100, (row.value / 0.2) * 100)}%` }}
                  />
                </span>
                <span className="wer-row__val">{row.shown}</span>
              </li>
            ))}
          </ul>
          <p className="callout__note">
            5 gerçek dikte kümesinde WER <strong>0,141–0,177</strong> (ort. <strong>0,155</strong>).
            Not terimlerinin <strong>82/86</strong>’sı doğru yazıldı (ör. 12/12, 24/25).
          </p>
        </div>
      </div>

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Dikte metnini temizleme"],
            [
              "Taban model",
              <>
                <code>Qwen3.5-4B</code> + QLoRA (r=16, alfa=32)
              </>,
            ],
            ["Sürüm", "v1.6"],
            ["Eğitim", "14.672 sentetik örnek; Colab L4’te 1.834 adım; 2 sa 24 dk"],
            ["Lisans", "Kod MIT; v1.6 veri ve ağırlık CC BY-NC-SA 4.0; taban Apache-2.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>Sayıya boşluksuz bitişik kısaltma notlarında (ör. QN4) eşleşme kaçabiliyor.</li>
            <li>
              Metin sonundaki anlamlı “Unuttum.” gibi ifadeler bazen silme komutu sanılabiliyor.
            </li>
            <li>Yaklaşık 150 kelimeden uzun dikteleri parçalara bölün.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   06 · Megazeka-Pi
================================================================== */

function ModelPi() {
  const m = PI;

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="π’yi kafasına göre seçmez."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Pi, çember ve daire problemlerini adım adım çözer. Soruda verilenleri, isteneni
          ve formülü ayırır; ara işlemleri tek satırlık eşitliklerle yazar ve{" "}
          <strong>Cevap:</strong> satırıyla bitirir.
        </p>
        <p>
          Temel kuralı şudur: soru π için bir değer veriyorsa (<code>3</code>, <code>3,14</code>,{" "}
          <code>22/7</code>) yalnızca o değeri kullanır. Değer verilmemişse sonucu π cinsinden
          bırakır (<code>36π cm²</code>) ve π’yi kendi seçtiği bir sayıyla değiştirmez.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Değişmeyen π kuralı</span>
            <span className="panel-label__aside">tüm kümelerde 0 ihlal</span>
          </div>
          <div className="pi-diagram-row">
            <svg className="pi-diagram-svg" viewBox="0 0 100 100" aria-hidden="true">
              <path
                d="M50 50 L50 12 A38 38 0 0 1 82.9 69 Z"
                fill="rgba(201,100,66,0.14)"
              />
              <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M50 50 L50 12" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M50 50 L82.9 69" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path
                d="M50 12 A38 38 0 0 1 82.9 69"
                fill="none"
                stroke="#C96442"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="50" cy="50" r="2.2" fill="currentColor" />
            </svg>
            <div>
              <p className="metric-desc" style={{ marginBottom: 6 }}>
                <strong>Değer verildiyse yalnızca onu kullanır; verilmediyse π’yi yerinde bırakır.</strong>
              </p>
              <p className="metric-desc" style={{ marginBottom: 0 }}>
                Kör testte denetlenen <strong>368 ara eşitliğin hepsi doğru</strong>. Taban model
                esnek okumayla en az 86/120 biliyor; v1.0’ın asıl kazancı biçim, π kuralı uyumu ve
                tutarlılık.
              </p>
            </div>
          </div>
        </div>

        <DocsTable
          caption="Megazeka-Pi sonuçları: taban model ve v1.0 karşılaştırması."
          head={["Küme", "Taban (katı)", "v1.0"]}
          highlightCol={2}
          rows={[
            ["Kör gercek1: 120 elle yazılmış soru", "1/120", "118/120"],
            ["Eğitimle ortak yapısı olmayan 56 soru", "—", "56/56"],
            ["Sentetik test: 1.000", "—", "995/1000"],
          ]}
        />
      </div>

      <DocsTable
        caption="Megazeka-Pi örnek soruları ve Cevap satırları."
        head={["Örnek soru (17 soru türünden dördü)", "Cevap:"]}
        highlightCol={1}
        rows={[
          ["Yarıçapı 7 cm olan dairenin alanı kaç cm²’dir? (π = 3)", "147 cm²"],
          ["r = 6 cm olan dairenin alanı?", "36π cm²"],
          ["Yarıçapı 9 cm ve merkez açısı 120° olan dilimin çevresi? (π cinsinden)", "6π + 18 cm"],
          ["Yarıçapı 12 m havuzun etrafına 2 m yol; yolun alanı? (π = 3)", "156 m²"],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Çember ve daire problemleri, π kuralıyla"],
            [
              "Taban model",
              <>
                <code>unsloth/Qwen3.5-4B</code> + 4-bit QLoRA (r=16, alfa=32)
              </>,
            ],
            [
              "Eğitim",
              "20.000 doğrulanmış sentetik örnek; 2.500 adım; Colab Pro L4’te yaklaşık 78 dk",
            ],
            ["Sürüm", "v1.0"],
            ["Lisans", "Kod MIT; adaptör Apache-2.0; veri CC0-1.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Kapsam ve sınırlar</h4>
          <ul className="callout__list">
            <li>
              <strong>17 soru türü:</strong> çap/yarıçap, çevre, alan, ters sorular, dilim, yay,
              halka, yarım/çeyrek daire, sözel tekerlek/pizza/çit/saat problemleri.
            </li>
            <li>
              <strong>Kapsam dışı:</strong> taralı alan, birim çevirme, akrep soruları.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   07 · Megazeka-Decision Flash
================================================================== */

function ModelDecision() {
  const m = DECISION;
  const decisionExamples: { kind: string; prompt: string; result: string; detail: string }[] = [
    {
      kind: "choice",
      prompt: "849201 numaralı siparişimde kredi kartımdan 1.490 TL iki defa çekilmiş, fazla çekimin iadesini rica ediyorum.",
      result: "odeme_fatura (%96,3)",
      detail: "kargo %0,9 · ürün %1,3 · teknik %1,5",
    },
    {
      kind: "noul",
      prompt: "Müşteri mevcut siparişini tamamen iptal etmek istiyor mu?",
      result: "hayır (%95,6)",
      detail: "evet %4,4 — yalnızca fazla çekimin iadesi",
    },
    {
      kind: "choice",
      prompt: "Uygulamaya parmak iziyle girerken ekran beyaz kalıyor ve 3 sn sonra kapanıyor (iOS 19.2).",
      result: "mobil_teknik (%92,9)",
      detail: "güvenlik %4,1 · satış %1,7 · abonelik %1,4",
    },
    {
      kind: "choice · şivesiz",
      prompt: "ya kardesim 5 gundur subede bekliyo kargo bi turlu dagitima cikmadi",
      result: "teslimat (%89,9)",
      detail: "hasarlı %3,5 · hesap %4,7 · ödeme %2,0",
    },
  ];

  const eceRows = [
    { label: "Taban (test_in)", value: 0.1475, shown: "0,1475" },
    { label: "Flash v1 (test_in)", value: 0.031, shown: "0,0310" },
    { label: "Flash v1 (kor_test)", value: 0.0483, shown: "0,0483" },
    { label: "GGUF F16 (kor_test)", value: 0.0508, shown: "0,0508" },
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Metin üretmez; tek geçişte kalibre olasılık döndürür."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Decision Flash, sohbet veya uzun metin üretmek yerine tek bir ileri geçişte (
          <em>single forward pass</em>) verilen bir bağlam (<code>state</code>) üzerinden{" "}
          <code>choice</code> (çoktan seçmeli), <code>noul</code> (evet/hayır) ve{" "}
          <code>score</code> (sıralı puanlama) soruları için kalibre edilmiş olasılık dağılımı
          üretir.
        </p>
        <p>
          Yalnızca İngilizce eğitilmiş <code>Mapika/decider-2b</code> (
          <code>Qwen/Qwen3.5-2B-Base</code>, 1,88B, Apache 2.0) tabanı üzerinde, CC BY-SA 4.0’dan
          tamamen arındırılmış <strong>14.422</strong> Türkçe ağırlıklı yumuşak-etiketli (soft-label)
          örnekle eğitildi. Her epoch’ta taze şık permütasyonu uygulanarak konum yanlılığı azaltıldı;
          yerel kullanım için <code>F16</code>, <code>Q8_0</code> ve <code>Q4_K_M</code> GGUF
          paketleri çıkarıldı.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Karar provası (canlı Q8_0 GGUF)</span>
            <span className="panel-label__aside">tek geçiş → olasılık dağılımı</span>
          </div>
          <ol className="io-list">
            {decisionExamples.map((row, idx) => (
              <li className="io-row io-row--stacked" key={idx}>
                <div className="io-in">
                  <span className="io-tag">{row.kind}</span>
                  {row.prompt}
                </div>
                <div className="io-out">
                  <span className="io-tag" style={{ color: "var(--accent-strong)" }}>
                    flash-v1 →
                  </span>
                  <strong>{row.result}</strong>{" "}
                  <span style={{ color: "var(--ink-secondary)", fontSize: "12px" }}>
                    ({row.detail})
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Kalibrasyon hatası (ECE ↓)</span>
            <span className="panel-label__aside">düşük olan iyi · 4,8× iyileşme</span>
          </div>
          <p className="metric-stat">
            0,031 <span>test_in ECE</span>
          </p>
          <ul className="wer-list">
            {eceRows.map((row) => (
              <li className="wer-row" key={row.label}>
                <span className="wer-row__label">{row.label}</span>
                <span className="wer-row__bar" aria-hidden="true">
                  <span
                    className="wer-row__fill"
                    style={{ width: `${Math.min(100, (row.value / 0.16) * 100)}%` }}
                  />
                </span>
                <span className="wer-row__val">{row.shown}</span>
              </li>
            ))}
          </ul>
          <div
            role="img"
            aria-label="Eğitilen parametre oranı: 24.182.784 / 1.906.007.872, yaklaşık yüzde 1,27."
            style={{ marginTop: 14 }}
          >
            <div className="meter-meta">
              <span>Eğitilen parametre (LoRA r=32)</span>
              <span>24.182.784 / 1.906.007.872 (≈ %1,27)</span>
            </div>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: "2%" }} />
            </div>
          </div>
          <p className="callout__note">
            RTX 4060 CUDA’da 136 kör+simetri sorusu: <code>Q4_K_M</code> <strong>11,63 sn</strong>,{" "}
            <code>Q8_0</code> <strong>13,20 sn</strong>, <code>F16</code> <strong>16,28 sn</strong>.
          </p>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-Decision Flash v1 sonuçları: taban Mapika/decider-2b, Flash v1 ham (T=1,0) ve kalibreli (by_type) karşılaştırması."
        head={["Küme / Metrik", "Taban decider-2b", "Flash v1 (Ham T=1,0)", "Flash v1 (Kalibreli)"]}
        highlightCol={2}
        rows={[
          ["test_in doğruluk (1.349)", "%73,91", "%82,88 (+8,97)", "%82,88"],
          ["test_in Soft NLL / Brier ↓", "1,3588 / 0,2992", "0,7023 / 0,1474", "0,6886 / 0,1432"],
          ["test_in ECE (10-bin) ↓", "0,1475", "0,0310 (4,8×)", "0,0691"],
          ["val doğruluk / ECE (1.371)", "%76,37 / 0,1234", "%84,25 / 0,0330", "%84,25 / 0,0743"],
          ["kor_test — 100 sıfır-sızıntı özgün TR", "%82,00 (Brier 0,235)", "%86,00 (Brier 0,146)", "%86,00 (Brier 0,147)"],
          ["simetri_test — 36 ters şık", "%88,89 (tutar %94,4)", "%91,67 (tutar %97,2)", "%91,67 (max L1 0,204)"],
          [
            "Canlı GGUF (RTX 4060, kor / simetri)",
            "—",
            "F16 & Q8_0: %87,0 / %91,7",
            "Q4_K_M: %85,0 / %91,7",
          ],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Tek geçişte kalibre Türkçe karar (choice, noul, score)"],
            [
              "Taban model",
              <>
                <code>Mapika/decider-2b</code> (<code>Qwen3.5-2B-Base</code>) + LoRA (r=32) · GGUF
              </>,
            ],
            ["Sürüm", "flash-v1"],
            [
              "Eğitim",
              "14.422 temiz satır (0 CC BY-SA, %8,8 EN replay); Colab Pro L4 (fla-core Triton), 2 sa 46 dk",
            ],
            ["Çalıştırma", "Python / PEFT (karar.py) · llama.cpp GGUF (F16 3,78 / Q8_0 2,01 / Q4_K_M 1,29 GB)"],
            ["Lisans", "Kod MIT · ağırlık/GGUF/özgün veri CC BY-NC-SA 4.0 · taban Apache-2.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              <strong>Sıcaklık seçimi:</strong> Soft CE + Brier eğitimi ham modeli (<code>T=1,0</code>)
              zaten keskin kalibre ettiği için (<code>test_in ECE 0,0310</code>,{" "}
              <code>kor_test ECE 0,0483</code>) keskin karar eşiklerinde <code>T=1,0</code>,
              yumuşak öğretmen dağılımına yakınsamada <code>temperature_by_type</code> (
              <code>choice=1,26</code>, <code>noul=1,14</code>, <code>score=1,09</code>) daha iyidir.
            </li>
            <li>
              <strong>Kalan zayıf alanlar (<a href="#decision-pro" className="inline-action">Megazeka-Decision Pro</a>’da çözüldü):</strong> kör testte{" "}
              <code>factuality_score</code> (<code>0/2</code>), <code>risk_score</code> (
              <code>1/3</code>) ve <code>security</code> (<code>2/4</code>). Buna karşılık{" "}
              <code>grammar</code> <code>0/4 → 3/4</code>, <code>noul</code>{" "}
              <code>%83,7 → %93,0</code> sıçradı.
            </li>
            <li>
              Üretici sohbet modeli değildir; hukuk, finans, sağlık veya güvenlik gibi kritik
              kararlarda insan onayı olmadan tek başına kullanılmamalıdır.
            </li>
          </ul>
          <p className="callout__note">
            Lisans temizliği: <code>ForumSohbetleri</code> (1.864 CC BY-SA satırı) çıkarıldı;{" "}
            <code>FineWeb</code> (ODC-By 1.0) yalnız eğitimde atıfla kullanıldı, HF veri paketinde
            yeniden dağıtılmaz.
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   08 · Megazeka-Decision Pro
================================================================== */

function ModelDecisionPro() {
  const m = DECISION_PRO;
  const proExamples: { kind: string; prompt: string; result: string; detail: string }[] = [
    {
      kind: "choice · /v1/systemone",
      prompt: "849201 numaralı siparişimde kredi kartımdan 1.490 TL iki defa çekilmiş, fazla çekimin iadesini rica ediyorum.",
      result: "odeme_fatura (%94,4)",
      detail: "kargo %1,4 · ürün %1,3 · teknik %2,9",
    },
    {
      kind: "noul · /v1/systemone",
      prompt: "Müşteri mevcut siparişini tamamen iptal etmek istiyor mu?",
      result: "hayır (%96,2)",
      detail: "evet %3,8 — yalnızca fazla çekimin iadesi",
    },
    {
      kind: "choice · şivesiz",
      prompt: "ya kardesim 5 gundur subede bekliyo kargo bi turlu dagitima cikmadi",
      result: "teslimat (%94,1)",
      detail: "hasarlı %2,8 · hesap %1,8 · ödeme %1,4",
    },
    {
      kind: "choice · teknik",
      prompt: "Uygulamaya parmak iziyle girerken ekran beyaz kalıyor ve 3 sn sonra kapanıyor (iOS 19.2).",
      result: "mobil_teknik (%93,9)",
      detail: "güvenlik %2,9 · satış %1,5 · abonelik %1,7",
    },
  ];

  const brierRows = [
    { label: "Flash v1 (kor_test)", value: 0.1464, shown: "0,1464" },
    { label: "Taban T-Decision-4B", value: 0.0354, shown: "0,0354" },
    { label: "Pro v1 bf16 (kor_test)", value: 0.0098, shown: "0,0098" },
    { label: "Pro Q8_0 /v1/systemone", value: 0.0095, shown: "0,0095" },
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Çift yönlü tam dikkat, tek geçişte %98–%99 kör doğruluk ve yerel /v1/systemone."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Decision Pro, <code>t-tech/T-Decision-1-4B</code> (
          <code>Qwen3.5-4B</code> tabanlı 5,17B toplam = 4,84B bağsız <code>lm_head</code> dil
          modeli + 0,33B dondurulmuş görüntü kodlayıcı, <code>is_causal=False</code> çift yönlü
          dikkat, Apache 2.0) üzerine kurulmuş büyük kardeş karar modelidir. Flash v1’den farklı
          olarak sıralı <code>score</code> sorularını da tek ileri geçişte puanlar ve görüntü
          kulesini dondurulmuş hâlde (<code>mmproj-BF16</code>) korur.
        </p>
        <p>
          Flash v1’in zayıf kaldığı Türkçe beceriler (<code>factuality_score</code>,{" "}
          <code>risk_score</code>, <code>security</code>, <code>routing_score</code>,{" "}
          <code>nli</code>, <code>pragmatics</code>) için <strong>+240 özgün Türkçe satır</strong>{" "}
          eklenerek <strong>14.662</strong> temiz satırla (0 CC BY-SA, 0 sızıntı) eğitildi. Taban
          modelde Türkçe sorularda yalnızca <strong>%1,75</strong> olan geçerli şık olasılık
          kütlesi (<code>mean_label_mass</code>) tam-sözlük Soft CE + <code>0,5 × Brier</code>{" "}
          kaybıyla <strong>%99,98</strong>’e kilitlendi. GGUF dosyalarına{" "}
          <code>qwen35.decision.type = "pplx-decider"</code>,{" "}
          <code>qwen35.attention.causal = false</code> ve <code>systemone.jinja</code> gömülerek{" "}
          <code>llama-server</code> üzerinde sıfır ek kodla yerel{" "}
          <code>POST /v1/systemone</code> hazır hâle getirildi.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Canlı /v1/systemone provası (Q8_0)</span>
            <span className="panel-label__aside">RTX 4060 · 55,4 ms/soru</span>
          </div>
          <ol className="io-list">
            {proExamples.map((row, idx) => (
              <li className="io-row io-row--stacked" key={idx}>
                <div className="io-in">
                  <span className="io-tag">{row.kind}</span>
                  {row.prompt}
                </div>
                <div className="io-out">
                  <span className="io-tag" style={{ color: "var(--accent-strong)" }}>
                    pro-v1 →
                  </span>
                  <strong>{row.result}</strong>{" "}
                  <span style={{ color: "var(--ink-secondary)", fontSize: "12px" }}>
                    ({row.detail})
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Kör test Brier skoru (↓)</span>
            <span className="panel-label__aside">düşük olan iyi · Flash’tan 15× düşük</span>
          </div>
          <p className="metric-stat">
            0,0095 <span>Q8_0 kor_test Brier</span>
          </p>
          <ul className="wer-list">
            {brierRows.map((row) => (
              <li className="wer-row" key={row.label}>
                <span className="wer-row__label">{row.label}</span>
                <span className="wer-row__bar" aria-hidden="true">
                  <span
                    className="wer-row__fill"
                    style={{ width: `${Math.min(100, (row.value / 0.16) * 100)}%` }}
                  />
                </span>
                <span className="wer-row__val">{row.shown}</span>
              </li>
            ))}
          </ul>
          <div
            role="img"
            aria-label="Eğitilen parametre oranı: 47.579.136 / 5.222.543.872, yaklaşık yüzde 0,91."
            style={{ marginTop: 14 }}
          >
            <div className="meter-meta">
              <span>Eğitilen parametre (LoRA r=32, 152 LM katmanı)</span>
              <span>47.579.136 / 5.222.543.872 (≈ %0,91)</span>
            </div>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: "1.5%" }} />
            </div>
          </div>
          <p className="callout__note">
            RTX 4060 8 GB’ta 136 kör+simetri sorusu (<code>/v1/systemone</code>):{" "}
            <code>Q4_K_M + mmproj</code> <strong>7,42 sn</strong> (5.455 MiB toplam VRAM,{" "}
            <code>text/image/video → decisions</code>), <code>Q8_0</code>{" "}
            <strong>7,54 sn</strong> (6.488 MiB) — tek geçişli <code>score</code> sayesinde Flash
            v1’den (~11,6 sn) bile hızlı.
          </p>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-Decision Pro v1 sonuçları: Flash v1, taban T-Decision-1-4B, Pro v1 PyTorch bf16 ve canlı RTX 4060 /v1/systemone GGUF karşılaştırması."
        head={["Küme / Metrik", "Flash v1 (1,88B)", "Taban T-Dec-4B", "Pro v1 (bf16 / GGUF)"]}
        highlightCol={3}
        rows={[
          ["test_in doğruluk (1.349)", "%82,88", "%85,99", "%89,62 (+3,63 / +6,74)"],
          ["test_in Soft NLL / Brier ↓", "0,7023 / 0,1474", "0,7063 / 0,1094", "0,5467 / 0,0694"],
          ["val doğruluk / label mass", "%84,25 / —", "%84,76 / %1,75", "%90,23 / %99,98"],
          ["kor_test — 100 sıfır-sızıntı TR", "%86,00 (Brier 0,146)", "%95,00 (Brier 0,035)", "%98,00 (Brier 0,0098)"],
          ["kor_test kırılımı (choice / noul / score)", "%88,9 / %93,0 / %66,7", "%94,4 / %100 / %85,7", "%100 / %100 / %90,5"],
          ["simetri_test — 36 ters şık", "%91,67 (tutar %97,2)", "%94,44 (tutar %100)", "%100 (36/36 · tutar %100)"],
          [
            "Canlı RTX 4060 /v1/systemone (136 soru)",
            "11,6–16,3 sn",
            "—",
            "Q8_0 %98,0 (7,54 sn) · Q4+mm %99,0 (7,42 sn)",
          ],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Çift yönlü tek geçişte kalibre Türkçe karar + çok-kipli /v1/systemone"],
            [
              "Taban model",
              <>
                <code>t-tech/T-Decision-1-4B</code> (<code>Qwen3.5-4B</code>,{" "}
                <code>is_causal=False</code>) + LoRA (r=32) · GGUF + <code>mmproj</code>
              </>,
            ],
            ["Sürüm", "pro-v1"],
            [
              "Eğitim",
              "14.662 temiz satır (+240 özgün zayıf-alan eki, 0 CC BY-SA); Colab Pro L4 bf16, 2 epoch (2.156 adım)",
            ],
            [
              "Çalıştırma",
              "llama-server native POST /v1/systemone (Q8_0 5,16 / Q4_K_M 3,10 / mmproj 0,68 GB) · PyTorch (karar_pro.py)",
            ],
            ["Lisans", "Kod MIT · ağırlık/GGUF/özgün veri CC BY-NC-SA 4.0 · taban Apache-2.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              <strong>22 becerinin 20’sinde %100:</strong> Flash v1’in tüm zayıf noktaları (
              <code>factuality_score</code> 2/2, <code>risk_score</code> 3/3,{" "}
              <code>security</code> 4/4, <code>nli</code> 9/9, <code>pragmatics</code> 8/8,{" "}
              <code>sentiment_score</code> 5/5) tam skor aldı.
            </li>
            <li>
              <strong>Kalan 2 kör hata (bf16 &amp; Q8_0):</strong> İkisi de komşu <code>score</code>{" "}
              kademeleri arasındaki yumuşak sınırda (<code>kor_score_01</code> hedef{" "}
              <code>55/40</code> ve <code>kor_kalite_02</code> seviye 2/3); <code>Q4_K_M</code> ise
              100 soruda <strong>99/100</strong> yaptı (tek hata <code>kor_destek_04</code> seviye
              2/3).
            </li>
            <li>
              <strong>Kalibrasyon:</strong> <code>val</code> üzerinde fitted sıcaklık zaten 1’e çok
              yakın (<code>T=1,0555</code>); keskin karar eşikleri için ham (<code>T=1,0</code>)
              önerilir. Çok-kipli <code>mmproj-BF16</code> dondurulmuş olarak taşınır ve{" "}
              <code>llama-server</code>’da yükleme/modalite testi geçmiştir; Türkçe görsel karar
              kümesi ayrıca ölçülmemiştir.
            </li>
          </ul>
          <p className="callout__note">
            <code>llama-server</code> çalıştırırken çift yönlü dikkat için{" "}
            <code>-b 4096 -ub 4096</code> önerilir; 24/32 katman GatedDeltaNet olduğundan 4K
            bağlamda KV önbelleği çok küçüktür.
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   09 · Megazeka-Base-Ters
================================================================== */

function ModelBaseTers() {
  const m = BASE_TERS;
  const reverseExamples: { ending: string; generated: string; note: string }[] = [
    {
      ending: "dedi ve kapıyı çarpıp çıktı.",
      generated:
        "Sabah saatlerinde İstanbul’dan İstanbul Havalimanı’na gitmek için yola çıkan yolculardan biri, önünde diz çökerek, \"Böyle bir şey yok, böyle bir şey yok\"",
      note: "adım 4.500 · 117,2M R2L",
    },
    {
      ending: "şeklinde açıklamalarda bulundu.",
      generated:
        "Süper Lig’de umutları ve hedefleri için çalışmaya devam edeceklerini belirten Yıldırım, “Hep birlikte lige en iyi şekilde hazırlanıp, iki takım da şampiyon olmak üzere yola çıkacağız. İnanıyorum ki mutlak 3 puanı alıp, süper lige çıkmak üzere yola çıkacağız”",
      note: "adım 4.500 · 117,2M R2L",
    },
    {
      ending: "diyerek sözlerini tamamladı.",
      generated:
        "Bakan Selçuk, yerli ve yabancı turistlere hizmet etmek için büyük bir özveri ve özveriyle çalıştıklarını anlattı. Sizlerin gayretlerinin kendileri için çok değerli olduğunu ifade eden Selçuk, “Türkiye’nin kalkınması ve gelişmesi için tüm imkanlarımızı seferber etmeye devam ediyoruz”",
      note: "adım 4.500 · 117,2M R2L",
    },
  ];

  const morphRows = [
    { label: "Kök (İleri L2R)", value: 5.1175, shown: "5,12 nats" },
    { label: "Kök (Geri R2L)", value: 1.8743, shown: "1,87 nats" },
    { label: "Ek (İleri L2R)", value: 1.7719, shown: "1,77 nats" },
    { label: "Ek (Geri R2L)", value: 4.4701, shown: "4,47 nats" },
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Sonraki kelimeyi değil, bir önceki kelimeyi tahmin eden sıfırdan 117,2M Türkçe base model."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Base-Ters, bir sohbet ya da görev aracı değil; sondan eklemeli ve yüklemi sonda
          (SOV) olan Türkçede <em>“Dilin Zaman Oku” (Arrow of Time)</em> hipotezini sınamak için
          sıfırdan eğitilmiş kontrollü bir bilimsel base model deneyidir. Orijinal GPT-1 ölçeğinde (
          <strong>117,2M parametre</strong>, 13 katman, RoPE, RMSNorm, SwiGLU, FlashAttention,
          1024 bağlam) birebir aynı veri, aynı paylaşımlı 32K Türkçe BPE tokenizer (
          <code>6,21</code> karakter/token), aynı tohum (<code>seed=42</code>) ve aynı
          hiperparametrelerle <strong>Geri (R2L)</strong> ve <strong>İleri (L2R)</strong> ikiz
          modeller <strong>2,36 milyar</strong> FineWeb-2 Türkçe token üzerinde eğitildi.
        </p>
        <p>
          2.567 kesilmemiş resmi FineWeb-2 test belgesinde (5,01M bayt) makro düzeyde iki yön
          istatistiksel olarak eşitlenirken (<code>BPB 0,90275 vs 0,90277</code>,{" "}
          <code>p=0,199</code>), aynı 951.769 içerik tokenında hizalı bakıldığında dev bir{" "}
          <strong>Türkçe morfoloji çaprazlaması</strong> ortaya çıktı: geri model ek ve yüklemden
          kök tahmininde <strong>25,6×</strong>, ileri model kökten ek tahmininde{" "}
          <strong>14,9×</strong> daha düşük şaşkınlığa ulaştı. Sonuçlar{" "}
          <a
            href="https://zenodo.org/records/25693981"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action"
          >
            Zenodo Preprint (DOI 10.5281/zenodo.25693980)
          </a>{" "}
          olarak yayımlandı.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Sağdan sola üretim provası (117,2M R2L)</span>
            <span className="panel-label__aside">son cümle → geçmiş bağlam</span>
          </div>
          <ol className="io-list">
            {reverseExamples.map((row, idx) => (
              <li className="io-row io-row--stacked" key={idx}>
                <div className="io-in">
                  <span className="io-tag">son parça</span>
                  …{row.ending}
                </div>
                <div className="io-out">
                  <span className="io-tag" style={{ color: "var(--accent-strong)" }}>
                    ← geri üretim
                  </span>
                  {row.generated} <strong>{row.ending}</strong>{" "}
                  <span style={{ color: "var(--ink-secondary)", fontSize: "12px" }}>
                    ({row.note})
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Türkçe morfoloji çaprazlaması (NLL ↓)</span>
            <span className="panel-label__aside">951.769 hizalı içerik tokenı</span>
          </div>
          <p className="metric-stat">
            0,9028 <span>R2L BPB (Δ +0,00002 · p=0,199)</span>
          </p>
          <ul className="wer-list">
            {morphRows.map((row) => (
              <li className="wer-row" key={row.label}>
                <span className="wer-row__label">{row.label}</span>
                <span className="wer-row__bar" aria-hidden="true">
                  <span
                    className="wer-row__fill"
                    style={{ width: `${Math.min(100, (row.value / 5.5) * 100)}%` }}
                  />
                </span>
                <span className="wer-row__val">{row.shown}</span>
              </li>
            ))}
          </ul>
          <div
            role="img"
            aria-label="Sıfırdan eğitilen parametre: 117.199.104, yüzde 100."
            style={{ marginTop: 14 }}
          >
            <div className="meter-meta">
              <span>Sıfırdan eğitilen parametre (Modern GPT-1)</span>
              <span>117.199.104 / 117.199.104 (%100)</span>
            </div>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: "100%" }} />
            </div>
          </div>
          <p className="callout__note">
            Colab Pro <code>A100-SXM4-40GB</code> (BF16 + <code>torch.compile</code>):{" "}
            <strong>~192.200 token/sn</strong>, tek epoch 4.500 adım (2,36B token) ≈{" "}
            <strong>3,5 saat/ikiz</strong>. Yerel 23,2M duman ikizi RTX 4060’ta 6,6 dk/ikiz.
          </p>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-Base-Ters v1.0 sonuçları: 2.567 kesilmemiş resmi FineWeb-2 Türkçe test belgesi (5,01M bayt) ve Türkçe tanı setleri."
        head={["Küme / Metrik", "İleri (L2R · 117,2M)", "Geri (R2L · 117,2M)", "Fark / Not"]}
        highlightCol={2}
        rows={[
          ["Tam belge BPB ↓ (2.567 belge)", "0,90275", "0,90277", "Δ +0,00002 (p = 0,199 · GA [-0,0008, +0,0008])"],
          ["Tam belge PPL / Belge galibiyeti", "26,772 (%48,8)", "26,774 (%51,2)", "R2L 1.315/2.567 belgede önde (r = 0,9946)"],
          ["Kök / Kelime başı (158.306 tok)", "5,1175 (PPL 166,9)", "1,8743 (PPL 6,52)", "Δ -3,2432 nats (R2L 25,6× düşük PPL)"],
          ["Ek / Kelime içi (205.151 tok)", "1,7719 (PPL 5,88)", "4,4701 (PPL 87,4)", "Δ +2,6981 nats (L2R 14,9× düşük PPL)"],
          ["Alan: Haber (515) / Ansiklopedi (55)", "0,8331 / 0,8772 BPB", "0,8309 / 0,8756 BPB", "Her iki yapısal alanda da R2L önde"],
          ["42 Türkçe minimal çift (4 kategori)", "%100,0 (42/42)", "%95,2 (40/42)", "Ünlü uyumu & SOV %100 · Çift yönlü %97,6"],
          ["12 Türkçe olgusal sıralama çifti", "1,177 BPB", "1,069 BPB", "R2L 9/12 kazandı (Wilcoxon p = 0,042)"],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Önceki kelimeyi (R2L) tahmin eden sıfırdan Türkçe base model deneyi"],
            [
              "Mimari",
              <>
                Sıfırdan <code>MegazekaBaseLM</code> (117,2M, 13 katman, RoPE, RMSNorm, SwiGLU,
                bağlı embedding, 32K TR BPE)
              </>,
            ],
            ["Sürüm", "v1.0 (ikiz: backward + forward BF16 safetensors, 223,55 MB/model)"],
            [
              "Veri & Eğitim",
              "FineWeb-2 tur_Latn (3,88M belge, 2,36B token, 4.500 adım, 0 sızıntı BLAKE2b dışlama); A100-40GB",
            ],
            [
              "Yayın & DOI",
              <>
                Zenodo Concept DOI <code>10.5281/zenodo.25693980</code> · v1.0{" "}
                <code>10.5281/zenodo.25693981</code>
              </>,
            ],
            ["Lisans", "Kod MIT · ağırlık/değerlendirme CC BY-NC-SA 4.0 · makale CC BY 4.0 · FineWeb-2 ODC-BY 1.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar ve sınırlar</h4>
          <ul className="callout__list">
            <li>
              <strong>Araştırma deneyi, sohbet asistanı değil:</strong> Talimat ince ayarı (SFT)
              yapılmamış saf taban (base) modeldir; bir son cümleden geriye doğru metin üretir veya
              olasılık puanlar.
            </li>
            <li>
              <strong>Duman testinde yakalanan kesim tuzağı:</strong> 510 tokendan sağdan kesilen
              belgelerde yapay sınır farkı (<code>5,96 vs 2,97 nats</code>) görüldüğü için ana
              ölçüm yalnızca kesilmemiş <code>len ≤ 1.022</code> tam belgelerde (<code>2.567/3.000</code>)
              yapıldı; sınır tokenı çıkarıldığında içerik farkı <code>+0,00195 nats/tok</code> (%0,06).
            </li>
            <li>
              <strong>Açık araştırma sınırları:</strong> Tek tohum (<code>seed=42</code>), paylaşımlı
              L2R-BPE tokenizer ve 117,2M GPT-1 ölçeği kullanıldı; R2L-merged BPE ve 1B+ çok-adımlı
              akıl yürütme testleri sonraki adım olarak bırakıldı.
            </li>
          </ul>
          <p className="callout__note">
            Depoda canlı sağdan-sola akışlı yerel web demosu (<code>scripts/demo_server.py</code>)
            ve 7/7 geçen adalet/hizalama birim testleri bulunur.
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   10 · Megazeka-LaTeX
================================================================== */

function ModelLatex() {
  const m = LATEX;
  const latexExamples: { kind: string; prompt: string; output: string; detail: string }[] = [
    {
      kind: "formul",
      prompt: "Sıfırdan sonsuza e üzeri eksi x kare dx integrali eşittir karekök pi bölü iki",
      output: "\\int_{0}^{\\infty} e^{-x^2} \\, dx = \\frac{\\sqrt{\\pi}}{2}",
      detail: "597 ms · 72,9 tok/sn",
    },
    {
      kind: "formul · çıplak",
      prompt: "karekok icinde a kare arti b kare bolu 2a",
      output: "\\frac{\\sqrt{a^2 + b^2}}{2a}",
      detail: "352 ms · sistem mesajsız gürültülü girdi",
    },
    {
      kind: "formul · fizik",
      prompt:
        "Einstein alan denklemi kozmolojik sabitli: R mü nü eksi bir bölü iki R g mü nü artı büyük Lambda g mü nü eşittir sekiz pi G bölü c üzeri dört T mü nü",
      output:
        "R_{\\mu\\nu} - \\frac{1}{2}R g_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}",
      detail: "875 ms · Q4_K_M",
    },
    {
      kind: "metin · koruma",
      prompt: "2026 yılında Ar-Ge bütçesi %18 arttı; R&D_2026 #4 raporu 12 kişiyle paylaşıldı.",
      output: "2026 yılında Ar-Ge bütçesi \\%18 arttı; R\\&D\\_2026 \\#4 raporu 12 kişiyle paylaşıldı.",
      detail: "748 ms · özel karakter kaçışı",
    },
  ];

  const blindRows = [
    { label: "Taban Qwen3.5-4B (genel)", value: 37.0, shown: "%37,0" },
    { label: "Taban Qwen3.5-4B (metin)", value: 15.0, shown: "%15,0" },
    { label: "LaTeX v1.0 (genel · 200)", value: 99.5, shown: "%99,5" },
    { label: "LaTeX v1.0 (formül · 100)", value: 100.0, shown: "%100,0" },
    { label: "LaTeX v1.0 (metin · 100)", value: 99.0, shown: "%99,0" },
    { label: "LaTeX v1.0 (çıplak · 45)", value: 100.0, shown: "%100,0" },
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Türkçe sözel formülden derlenebilir LaTeX gövdesine — 73 tok/sn yerel dizgi."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-LaTeX, Türkçe matematik, fizik ve kimya ifadelerini (<code>formul</code> modu) ve
          karma Türkçe ders notu, adım adım <code>align*</code> çözümü, <code>tabular</code> tablo
          ve teorem/liste tariflerini (<code>metin</code> modu) sohbet veya markdown sarmalayıcı
          eklemeden doğrudan derlenebilir LaTeX gövdesine çeviren iki modlu yerel uzmandır.
        </p>
        <p>
          <strong>13.816</strong> eğitim, <strong>600</strong> doğrulama, <strong>597</strong> iç
          test ve <strong>200</strong> izole kör örnekten oluşan özgün Türkçe veri kümesinin tamamı
          Node KaTeX ve gerçek MiKTeX <code>xelatex</code> derleyicisinden 0 hatayla geçirilmiştir.
          Çevrimdışı KaTeX canlı önizlemeli{" "}
          <a
            href="https://github.com/pandakingpunc/megazeka-latex-app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action"
          >
            megazeka-latex-app
          </a>{" "}
          masaüstü uygulamasıyla birlikte gelir; kodlar <strong>MIT</strong>, model ağırlıkları ve
          özgün veri <strong>CC BY-NC-SA 4.0</strong> lisanslıdır.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Canlı RTX 4060 Q4_K_M provası</span>
            <span className="panel-label__aside">llama-server Vulkan · ~73 tok/sn</span>
          </div>
          <ol className="io-list">
            {latexExamples.map((row, idx) => (
              <li className="io-row io-row--stacked" key={idx}>
                <div className="io-in">
                  <span className="io-tag">{row.kind}</span>
                  {row.prompt}
                </div>
                <div className="io-out">
                  <span className="io-tag" style={{ color: "var(--accent-strong)" }}>
                    v1.0 →
                  </span>
                  <code className="mono">{row.output}</code>{" "}
                  <span style={{ color: "var(--ink-secondary)", fontSize: "12px" }}>
                    ({row.detail})
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Kör test kırılımı (KaTeX geçerlilik ↑)</span>
            <span className="panel-label__aside">yüksek olan iyi · 200 izole soru</span>
          </div>
          <p className="metric-stat">
            %99,5 <span>(199 / 200 kör)</span>
          </p>
          <ul className="wer-list">
            {blindRows.map((row) => (
              <li className="wer-row" key={row.label}>
                <span className="wer-row__label">{row.label}</span>
                <span className="wer-row__bar" aria-hidden="true">
                  <span className="wer-row__fill" style={{ width: `${row.value}%` }} />
                </span>
                <span className="wer-row__val">{row.shown}</span>
              </li>
            ))}
          </ul>
          <div
            role="img"
            aria-label="Eğitilen parametre oranı: 42,47 milyon, yaklaşık yüzde 0,93."
            style={{ marginTop: 14 }}
          >
            <div className="meter-meta">
              <span>Eğitilen parametre (QLoRA r=32, alfa=64)</span>
              <span>42,47M (≈ %0,93)</span>
            </div>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: "1.5%" }} />
            </div>
          </div>
          <p className="callout__note">
            Saf çıktı disiplini <strong>%100</strong> (200/200), döngü/kesilme <strong>%0</strong>{" "}
            (0/200). Canlı RTX 4060 <code>Q4_K_M</code> masaüstü uygulamasında{" "}
            <strong>16/16 (%100)</strong> KaTeX geçerli (~73 tok/sn).
          </p>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-LaTeX v1.0 sonuçları: taban Qwen3.5-4B, v1-best adım 875, yayınlanan v1.0 adım 1.728, iç test ve canlı RTX 4060 Q4_K_M masaüstü uygulaması karşılaştırması."
        head={["Sürüm / Küme", "KaTeX Geç.", "Token F1", "SymPy Eşdeğer", "Not"]}
        highlightCol={1}
        rows={[
          [
            "Taban Qwen3.5-4B (kör 200)",
            "%37,0",
            "%60,49",
            "%60,0 (24/40)",
            "Metin %15 · çıplak SymPy %0 · dil kayması",
          ],
          [
            "v1-best adım 875 (kör 200)",
            "%99,5",
            "%84,15",
            "%83,53 (71/85)",
            "Döngü %0,5 · Saf Disiplin %100",
          ],
          [
            "v1.0 adım 1.728 — yayınlanan (kör 200)",
            "%99,5 (199/200)",
            "%86,24 (+25,75)",
            "%87,06 (74/85)",
            "Formül 100/100 · Çıplak 45/45 · Döngü %0",
          ],
          [
            "v1.0 iç test (597)",
            "%97,65",
            "%92,69",
            "%94,61 (351/371)",
            "Saf Disiplin %100 · onarım & koruma %100 EM",
          ],
          [
            "v1.0 Q4_K_M canlı RTX 4060 app (16)",
            "%100 (16/16)",
            "—",
            "—",
            "~73 tok/sn · 15 soru + /api/onar (14/14 test)",
          ],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            [
              "Taban",
              <>
                <code>unsloth/Qwen3.5-4B</code> + 4-bit QLoRA (r=32, alfa=64,{" "}
                <code>enable_thinking=False</code>)
              </>,
            ],
            ["Eğitim", "Colab Pro L4 bf16, 53 dk (52 dk 59 sn), 1.728 adım (2 epoch), 13,8 GB VRAM"],
            [
              "Veri",
              "13.816 train / 600 val / 597 test / 200 izole kör · 0 sızıntı · 0 CC BY-SA · %100 KaTeX + XeLaTeX",
            ],
            [
              "Dağıtım",
              <>
                GGUF <code>Q4_K_M</code> (2,69 GB) + <code>Q8_0</code> + LoRA + çevrimdışı KaTeX
                masaüstü uygulaması (<code>megazeka-latex-app</code>)
              </>,
            ],
            ["Lisans", "Kod MIT · ağırlık, GGUF ve özgün veri CC BY-NC-SA 4.0 · taban Apache-2.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              <strong>Çok sütunlu tablolar:</strong> <code>metin</code> modunda karmaşık tablolarda
              nadiren sütun sayısı / <code>&amp;</code> uyuşmazlığı görülebilir (<code>kor_test</code>{" "}
              <code>metin</code> 99/100); masaüstü uygulamasında bu durumda tek tıkla{" "}
              <code>/api/onar</code> çalışır.
            </li>
            <li>
              <strong>Gövde LaTeX çıktısı:</strong> Model <code>\documentclass</code> veya{" "}
              <code>\begin&#123;document&#125;</code> yazmaz; tam <code>.tex</code> şablonu
              uygulama veya dış sarıcı tarafından eklenir.
            </li>
            <li>
              <strong>Kapsam:</strong> 1.000+ kelimelik tam makale dizgisi için değil; formül,
              paragraf, adım adım çözüm, teorem ve tablo parçaları için tasarlanmıştır.
            </li>
          </ul>
          <p className="callout__note">
            <code>llama-server</code> ile çalıştırırken <code>--jinja -ngl 99 --reasoning-budget 0</code>{" "}
            ve istekte <code>chat_template_kwargs: &#123;"enable_thinking": false&#125;</code> ile{" "}
            <code>stop: ["&lt;|im_end|&gt;", "\nuser\n"]</code> kullanın.
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   11 · Megazeka-Lean
================================================================== */

function ModelLean() {
  const m = LEAN;
  const leanExamples: { kind: string; prompt: string; output: string; detail: string }[] = [
    {
      kind: "ispat · 0-sorry",
      prompt: "Her a, b, c, d reel sayısı için (a * c + b * d)² ≤ (a² + b²) * (c² + d²) eşitsizliğini kanıtla.",
      output:
        "theorem cauchy_schwarz_2d (a b c d : ℝ) : (a * c + b * d) ^ 2 ≤ (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) := by nlinarith [sq_nonneg (a * d - b * c)]",
      detail: "1.423 ms · 71,1 tok/sn · Lean 4 ✓",
    },
    {
      kind: "ispat · çıplak",
      prompt: "Her reel x için x^2 + 1 > 0 olduğunu ispatla.",
      output: "theorem kare_arti_bir_pozitif (x : ℝ) : 0 < x ^ 2 + 1 := by positivity",
      detail: "793 ms · sistem mesajsız · Lean 4 ✓",
    },
    {
      kind: "ifade · analiz",
      prompt: "Sürekli f, g : ℝ → ℝ fonksiyonlarının bileşkesi f ∘ g fonksiyonunun sürekli olduğunu ifade et.",
      output: "theorem surekli_bileske (f g : ℝ → ℝ) (hf : Continuous f) (hg : Continuous g) : Continuous (f ∘ g) := by sorry",
      detail: "970 ms · tip-denetimi ✓",
    },
    {
      kind: "onarım · /api/onar",
      prompt: "Hatalı `linarith` taktiğini gerçek Lean 4 derleyici hatasıyla onar (xy + yz + zx ≤ x² + y² + z²)",
      output:
        "theorem uc_degisken_esit (x y z : ℝ) : x * y + y * z + z * x ≤ x ^ 2 + y ^ 2 + z ^ 2 := by nlinarith [sq_nonneg (x - y), sq_nonneg (y - z), sq_nonneg (z - x)]",
      detail: "1.463 ms · tek tıkta Lean 4 ✓",
    },
  ];

  const blindRows = [
    { label: "Taban Qwen3.5-4B (sıkı ham)", value: 0.0, shown: "%0,0" },
    { label: "Taban Qwen3.5-4B (ayıklanmış*)", value: 47.0, shown: "%47,0" },
    { label: "Lean v1.0 (genel · 200)", value: 87.0, shown: "%87,0" },
    { label: "Lean v1.0 (BEq+ anlamsal · 200)", value: 74.0, shown: "%74,0" },
    { label: "Lean v1.0 (ifade · 110)", value: 96.4, shown: "%96,4" },
    { label: "Lean v1.0 (ispat 0-sorry · 90)", value: 75.6, shown: "%75,6" },
    { label: "Lean v1.0 (çıplak girdi · 45)", value: 91.1, shown: "%91,1" },
  ];

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Türkçe matematik önermesinden gerçek Lean 4 (Mathlib4) teoremine ve 0-sorry kanıta."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-Lean, Türkçe matematik ifadelerini, eşitsizliklerini ve teoremlerini doğrudan
          derlenebilir <strong>Lean 4 (v4.37.1) + Mathlib4</strong> koduna dönüştüren (
          <code>ifade</code> / Autoformalization) ve temel/orta düzey önermeleri <code>sorry</code>{" "}
          kullanmadan makine doğrulamalı kanıtlayabilen (<code>ispat</code>) iki modlu yerel
          uzmandır. Tüm değerlendirmeler gerçek Lean 4 çekirdeği ve çekirdek içi{" "}
          <strong>BEq+ anlamsal eşdeğerlik</strong> (<code>P_pred ↔ P_gold</code>) ile yapılır.
        </p>
        <p>
          <strong>13.337</strong> eğitim, <strong>600</strong> doğrulama, <strong>600</strong> iç
          test ve <strong>200</strong> izole kör örnekten oluşan 11 kategorilik özgün Türkçe veri
          kümesinin tamamı gerçek Lean 4 <code>v4.37.1</code> + Mathlib4 çekirdeğinden %100 derlenerek
          geçirilmiştir (0 çapraz sızıntı). Canlı Lean 4 çekirdek doğrulaması ve derleyici hatasıyla
          tek tıkla onarım sunan{" "}
          <a
            href="https://github.com/pandakingpunc/megazeka-lean-app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action"
          >
            megazeka-lean-app
          </a>{" "}
          masaüstü uygulamasıyla birlikte gelir; kodlar <strong>MIT</strong>, ağırlıklar ve özgün
          veri <strong>CC BY-NC-SA 4.0</strong> lisanslıdır.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Canlı RTX 4060 Q4_K_M + Lean 4 provası</span>
            <span className="panel-label__aside">llama-server Vulkan · ~72 tok/sn</span>
          </div>
          <ol className="io-list">
            {leanExamples.map((row, idx) => (
              <li className="io-row io-row--stacked" key={idx}>
                <div className="io-in">
                  <span className="io-tag">{row.kind}</span>
                  {row.prompt}
                </div>
                <div className="io-out">
                  <span className="io-tag" style={{ color: "var(--accent-strong)" }}>
                    v1.0 →
                  </span>
                  <code className="mono">{row.output}</code>{" "}
                  <span style={{ color: "var(--ink-secondary)", fontSize: "12px" }}>
                    ({row.detail})
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="docs-panel docs-panel--white">
          <div className="panel-label">
            <span>Kör test kırılımı (gerçek Lean 4 + BEq+ ↑)</span>
            <span className="panel-label__aside">yüksek olan iyi · 200 izole soru</span>
          </div>
          <p className="metric-stat">
            %87,0 <span>(174 / 200 · BEq+ %74,0)</span>
          </p>
          <ul className="wer-list">
            {blindRows.map((row) => (
              <li className="wer-row" key={row.label}>
                <span className="wer-row__label">{row.label}</span>
                <span className="wer-row__bar" aria-hidden="true">
                  <span className="wer-row__fill" style={{ width: `${row.value}%` }} />
                </span>
                <span className="wer-row__val">{row.shown}</span>
              </li>
            ))}
          </ul>
          <p className="callout__note" style={{ marginTop: 14 }}>
            *Ayıklanmış taban: eğitimsiz <code>Qwen3.5-4B</code> çıktısından markdown bloğu ve{" "}
            <code>import Mathlib</code> çıkarılarak yapılan hoşgörülü kıyas (<code>BEq+ %37,5</code>
            ). <strong>Megazeka-Lean v1.0</strong> sonuçları 0 ayıklamalı sıkı ham çıktılardır: Saf
            Disiplin <strong>%100</strong> (200/200), döngü <strong>%0</strong>.
          </p>
        </div>
      </div>

      <DocsTable
        caption="Megazeka-Lean v1.0 sonuçları: taban Qwen3.5-4B (sıkı ve ayıklanmış), yayınlanan v1-best LoRA, iç test, 200 kör test RTX 4060 Q4_K_M GGUF ve canlı masaüstü uygulaması karşılaştırması."
        head={["Sürüm / Küme", "Lean 4 Derleme", "BEq+ Denklik", "Token F1", "Not"]}
        highlightCol={1}
        rows={[
          [
            "Taban Qwen3.5-4B sıkı (kör 200)",
            "%0,0 (0/200)",
            "%0,0",
            "%52,45",
            "Disiplin %0 · markdown/import/sohbet sızıntısı",
          ],
          [
            "Taban Qwen3.5-4B ayıklanmış* (kör 200)",
            "%47,0 (94/200)",
            "%37,5 (75/200)",
            "—",
            "İfade %60,9 · İspat %30,0 · Çıplak %15,6",
          ],
          [
            "v1.0 LoRA v1-best — yayınlanan (kör 200)",
            "%87,0 (174/200)",
            "%74,0 (148/200)",
            "%87,85",
            "İfade %96,4 · İspat %75,6 · Çıplak %91,1 · Disiplin %100",
          ],
          [
            "v1.0 iç test (600 görünmemiş yapı)",
            "%96,83 (581/600)",
            "—",
            "%95,36",
            "İfade %99,0 · İspat %94,7 · EM %91,33",
          ],
          [
            "v1.0 GGUF Q4_K_M RTX 4060 (kör 200)",
            "%81,0 (162/200)",
            "%70,0 (140/200)",
            "%88,12",
            "62,9 tok/sn · İfade BEq+ %75,45 (tam parity) · Onarım %100",
          ],
          [
            "v1.0 Q4_K_M canlı app + Lean 4 (11)",
            "%90,9 (10/11)",
            "—",
            "—",
            "~72 tok/sn · /api/dogrula + /api/onar tek tıkla geçti (16/16 test)",
          ],
        ]}
      />

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            [
              "Taban",
              <>
                <code>unsloth/Qwen3.5-4B</code> + 4-bit QLoRA (r=32, alfa=64,{" "}
                <code>enable_thinking=False</code>)
              </>,
            ],
            ["Eğitim", "Colab Pro L4 bf16, 49 dk 12 sn, 1.668 adım (2 epoch), 12,4 GB VRAM"],
            [
              "Veri",
              "13.337 train / 600 val / 600 test / 200 izole kör · 11 kategori · 0 sızıntı · %100 Lean 4 v4.37.1",
            ],
            [
              "Dağıtım",
              <>
                GGUF <code>Q4_K_M</code> (2,69 GB) + <code>Q8_0</code> (4,40 GB) + LoRA + canlı
                Lean 4 doğrulamalı masaüstü uygulaması (<code>megazeka-lean-app</code>)
              </>,
            ],
            ["Lisans", "Kod MIT · ağırlık, GGUF ve özgün veri CC BY-NC-SA 4.0 · taban Apache-2.0"],
          ]}
        />

        <div className="callout">
          <h4 className="callout__title">Dürüst notlar</h4>
          <ul className="callout__list">
            <li>
              <strong>4-bit kuantizasyon farkı:</strong> <code>Q4_K_M</code>, <code>ifade</code>{" "}
              modunda LoRA ile birebir <code>BEq+</code> paritesi (<code>%75,45</code>) korurken
              çok adımlı <code>ispat</code> modunda ~11 puan düşer (<code>%75,6 → %64,4</code>).
              Maksimum 0-sorry ispat oranı için <code>Q8_0</code> önerilir.
            </li>
            <li>
              <strong>Sabit çekirdek sürümü:</strong> Model <code>Lean 4 v4.37.1</code> +{" "}
              <code>Mathlib4 v4.37.1</code> sözdizimiyle eğitilmiştir; çıktıya{" "}
              <code>import Mathlib</code> eklemez (masaüstü uygulaması derleme/indirmede otomatik
              sarar).
            </li>
            <li>
              <strong>Kapsam:</strong> Lisans/olimpiyat temel ve orta düzey 1–10 satırlık formal
              teorem/ispatlara odaklanır; uzun araştırma seviyesi kanıt arama motoru değildir.
            </li>
          </ul>
          <p className="callout__note">
            <code>llama-server</code> ile çalıştırırken <code>--jinja -ngl 99 --reasoning-budget 0</code>{" "}
            ve istekte <code>chat_template_kwargs: &#123;"enable_thinking": false&#125;</code> ile{" "}
            <code>stop: ["&lt;|im_end|&gt;", "\nuser\n", "\nassistant\n"]</code> kullanın.
          </p>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================
   12 · Megazeka-SVG
================================================================== */

const STAR_TARGET =
  "M50 14 L59.31 39.06 L86.14 40.26 L65.22 56.94 L72.34 82.74 L50 68 L27.66 82.74 L34.78 56.94 L13.86 40.26 L40.69 39.06 Z";

function ModelSvg() {
  const m = SVG;

  return (
    <article id={m.id} className="dossier" aria-labelledby={`${m.id}-baslik`}>
      <DossierHeader
        member={m}
        tagline="Denendi, olmadı. Bunu saklamıyoruz."
      />

      <div className="dossier__prose">
        <p>
          Megazeka-SVG, <code>google/gemma-4-E4B-it</code> modeline görselden ve yazıdan SVG çizmeyi
          öğretme denemesi. Model görseldeki rengi ve konumu buluyor ama biçimi tutturamıyor.
        </p>
        <p>
          50 test görselinde ön plan IoU <strong>0,30</strong>: kalp ovale dönüşüyor, ok üçgen
          oluyor, yıldız parçalanıyor. Yazıdan SVG’de taban modelin bile gerisinde. Projeye artık
          kaynak ayrılmıyor; kod, veri hattı, ödül fonksiyonları ve hazır ama çalıştırılmamış v1.3
          eğitimi açık.
        </p>
      </div>

      <div className="dossier__grid">
        <div className="docs-panel">
          <div className="panel-label">
            <span>Nerede tökezledi?</span>
            <span className="panel-label__aside">şematik: hedef → v1.2</span>
          </div>
          <div className="svg-fail-grid">
            <div className="svg-fail-card">
              <p className="svg-fail-card__title">kalp → oval</p>
              <div className="svg-fail-card__pair">
                <div className="svg-fail-stage">
                  <span>hedef</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <path
                      d="M50 86 C18 62 8 42 20 27 C31 14 46 20 50 32 C54 20 69 14 80 27 C92 42 82 62 50 86 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="svg-fail-stage svg-fail-stage--bad">
                  <span>v1.2</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <ellipse
                      cx="50"
                      cy="52"
                      rx="30"
                      ry="36"
                      fill="currentColor"
                      transform="rotate(-8 50 52)"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="svg-fail-card">
              <p className="svg-fail-card__title">ok → üçgen</p>
              <div className="svg-fail-card__pair">
                <div className="svg-fail-stage">
                  <span>hedef</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <path d="M10 42 H56 V22 L90 50 L56 78 V58 H10 Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="svg-fail-stage svg-fail-stage--bad">
                  <span>v1.2</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <path d="M22 20 L86 52 L26 82 Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="svg-fail-card">
              <p className="svg-fail-card__title">yıldız → parçalanmış</p>
              <div className="svg-fail-card__pair">
                <div className="svg-fail-stage">
                  <span>hedef</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <path d={STAR_TARGET} fill="currentColor" />
                  </svg>
                </div>
                <div className="svg-fail-stage svg-fail-stage--bad">
                  <span>v1.2</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <path d="M50 14 L61 39 L43 37 Z" fill="currentColor" />
                    <path d="M86 40 L64 56 L79 72 Z" fill="currentColor" />
                    <path d="M22 44 L43 56 L30 77 Z" fill="currentColor" />
                    <path d="M54 64 L57 69 L52 67 Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <p className="callout__note">
            Çıktı 128×128 tuvalde yalnızca <code>&lt;path&gt;</code> öğelerinden oluşur.
          </p>
        </div>

        <DocsTable
          caption="Megazeka-SVG sonuçları: taban E4B ve v1.2 + döngü kesici karşılaştırması."
          head={["Metrik", "Taban E4B", "v1.2 + döngü kesici"]}
          rows={[
            ["Geçerli XML / render oranı", "%86 / %85", <strong key="xml">%100 / %100</strong>],
            ["Görselden SVG SSIM", "0,363", <strong key="ssim">0,541</strong>],
            ["Yazıdan SVG CLIP", <strong key="clip">0,288</strong>, "0,267"],
            ["Yazıdan SVG medyan uzunluk", "—", <strong key="len">171 token</strong>],
          ]}
        />
      </div>

      <div className="dossier__meta-grid">
        <FactGrid
          items={[
            ["Görev", "Görselden ve yazıdan SVG çizme"],
            [
              "Taban model",
              <>
                <code>google/gemma-4-E4B-it</code> + LoRA
              </>,
            ],
            ["Sürüm", "v1.2 (beta)"],
            ["Durum", "Hedefe ulaşılamadı; projeye artık kaynak ayrılmıyor."],
            ["Çıktı", "128×128 tuval; yalnızca <path> öğeleri"],
            ["Lisans", "Kod MIT; LoRA ve GGUF Apache-2.0"],
          ]}
        />

        <div className="callout callout--warn">
          <h4 className="callout__title">Sürümler ve açık kalanlar</h4>
          <ul className="callout__list">
            <li>
              v1 ve v1.1’de 16.000 kanonik SVG ile SFT yapıldı; döngü kesici render oranını
              %100’e çıkardı.
            </li>
            <li>v1.2’de render + CLIP ödüllü GRPO kullanıldı.</li>
            <li>
              v1.3 için görsel ödüllü (IoU, renk, kenar) GRPO hazırlandı ama çalıştırılmadı; kod,
              veri hattı ve ödül fonksiyonları açık bırakıldı.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Chapters() {
  return (
    <section id="uzmanlar" className="docs-section" aria-labelledby="uzmanlar-baslik">
      <header className="docs-section__header">
        <h2 id="uzmanlar-baslik" className="docs-section__title">
          On iki dosya. On iki dürüst ölçüm.
        </h2>
        <p className="docs-section__lead">
          Her uzman için önce görev ve gerçek örnekler, sonra ölçüm tablosu, en sonda da sınırlar
          gelir. Sayıların tamamı ilgili depoların kaydedilmiş değerlendirmelerinden olduğu gibi
          aktarıldı; ölçülmemiş olanı ölçülmüş gibi anlatmıyoruz.
        </p>
      </header>

      <ModelMegazeka />
      <ModelSayi />
      <ModelDenklem />
      <ModelKesir />
      <ModelDikte />
      <ModelPi />
      <ModelDecision />
      <ModelDecisionPro />
      <ModelBaseTers />
      <ModelLatex />
      <ModelLean />
      <ModelSvg />
    </section>
  );
}
