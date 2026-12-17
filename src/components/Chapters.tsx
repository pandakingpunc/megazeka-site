import type { ReactNode } from "react";
import { FAMILY } from "@/data/family";
import { ArrowDown, ArrowRight, Fraction } from "./primitives";
import {
  ChapterFoot,
  ChapterHeader,
  ChapterLead,
  DataTable,
  FactList,
  LinkRow,
  ModuleLabel,
  NoteBlock,
  Panel,
  chapterVars,
} from "./ChapterParts";

const [MEGAZEKA, SAYI, DENKLEM, KESIR, DIKTE, PI, SVG] = FAMILY;

/* ==================================================================
   01 · Megazeka — Türkçe yazım atölyesi
================================================================== */

function ModelMegazeka() {
  const m = MEGAZEKA;
  const corrections: [string, string][] = [
    ["gidicem", "gideceğim"],
    ["yanlız", "yalnız"],
    ["Ankaraya", "Ankara’ya"],
  ];

  return (
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              Gidicem’i
              <br />
              <em>gideceğime</em>
              <br />
              çeviren küçük bir titizlik.
            </>
          }
        >
          <p>
            Megazeka, Türkçe metinlerdeki yazım yanlışlarını ve konuşma diline kaymış yazımları
            düzeltir: “gidicem” → “gideceğim”, “yanlız” → “yalnız”, “Ankaraya” → “Ankara’ya”.
          </p>
          <p>
            Bayt düzeyinde çalışan ByT5, Türkçe eklerdeki hataları da yakalar. Model, çevrimdışı
            çalışan bir Tkinter masaüstü arayüzüyle gelir. Eğitim amaçlı küçük bir deneydir;
            kusursuz bir yazım denetleyicisi değildir.
          </p>
        </ChapterLead>

        <Panel className="corrections">
          <ModuleLabel aside="konuşma dili → yazı dili">Düzeltme provası</ModuleLabel>
          <ol className="correction-list">
            {corrections.map(([wrong, right], index) => (
              <li className="correction-row" key={wrong}>
                <span className="correction-row__no" aria-hidden="true">
                  {String.fromCharCode(97 + index)}
                </span>
                <span className="correction-row__wrong">{wrong}</span>
                <span className="correction-row__arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
                <span className="correction-row__right">{right}</span>
              </li>
            ))}
          </ol>
        </Panel>

        <div className="module-gap grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ModuleLabel>v4 ne değiştirdi?</ModuleLabel>
            <div className="prose">
              <p>
                v4’te taban model <code>google/byt5-small</code>’dan{" "}
                <code>google/byt5-base</code>’e büyütüldü. LoRA r=16 ile 592.417.536 parametrenin
                10.764.288’i eğitilir. Eğitim 7.000 adım, 70.831 çift üzerinde yapıldı. Model
                dışında çalışan, isteğe bağlı bir sözlük katmanı (<code>--dictionary</code>) da var.
              </p>
            </div>

            <div
              className="param-bar"
              role="img"
              aria-label="Eğitilen parametre oranı: 10.764.288 / 592.417.536, yaklaşık yüzde 1,8."
            >
              <div className="param-bar__meta">
                <span className="mono-label">eğitilen parametre</span>
                <span>
                  <strong>10.764.288</strong> / 592.417.536
                </span>
              </div>
              <div className="param-bar__track" aria-hidden="true">
                <span className="param-bar__fill" />
              </div>
              <div className="param-bar__legend" aria-hidden="true">
                <span>LoRA r=16</span>
                <span>≈ %1,8</span>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <ModuleLabel>v3.2’den bu yana</ModuleLabel>
            <p className="pull-number">
              +3,5<span className="pull-number__unit"> puan</span>
            </p>
            <p className="pull-caption">
              Donmuş testte tam eşleşme v3.2’de %78,1; v4 + sözlükte %81,6. Farkın anlamlılığı
              için aşağıdaki notlara bakın.
            </p>
          </aside>
        </div>

        <div className="module-gap">
          <ModuleLabel aside="donmuş test · challenge kümeleri">Ölçüm</ModuleLabel>
          <DataTable
            caption="Megazeka yazım düzeltme sonuçları: v3.2, v4 ve v4 + sözlük karşılaştırması."
            head={["Küme", "v3.2", "v4", "v4 + sözlük"]}
            highlight={[3]}
            rows={[
              ["Donmuş test tam eşleşme (1.128)", "%78,1", "%79,3", "%81,6"],
              ["Donmuş test düzenleme F1", "0,909", "0,907", "0,913"],
              ["challenge3 (84)", "59", "73", "74"],
              ["challenge4 (90)", "30", "62", "75"],
              ["challenge5 (70)", "—", "44", "59"],
            ]}
          />
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Türkçe yazım düzeltme"],
                [
                  "Taban model",
                  <span key="base">
                    <code>google/byt5-base</code> + LoRA (r=16)
                  </span>,
                ],
                ["Sürüm", "v4"],
                ["Arayüz", "Tkinter; çevrimdışı çalışır"],
                ["Lisans", "Kod MIT; Common Voice cümleleri CC0-1.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock
              title="Dürüst notlar"
              items={[
                <>
                  <strong>Sözlük katmanı</strong> bazen yanlış adayı seçiyor:{" "}
                  <code>asensörü → sensörü</code>.
                </>,
                <>
                  İki düzenleme uzaklığındaki hatalar kaçabiliyor: <code>dikdörgen</code>.
                </>,
                <>
                  Marka adlarını bozabiliyor: <code>Netflix → Netfliz</code>.
                </>,
                <>
                  Donmuş testte v3.2 → v4 farkı gürültü sınırında (p=0,18); sözlük katmanının
                  katkısı ise anlamlı (p=0,0001).
                </>,
              ]}
            />
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka" },
                {
                  label: "Model",
                  href: "https://huggingface.co/pandakingpunc/megazeka-byt5-tr-spellfix",
                },
                {
                  label: "Veri",
                  href: "https://huggingface.co/datasets/pandakingpunc/megazeka-tr-spellfix-pairs",
                },
              ]}
            />
            <p className="mono-note">
              Eski sürümler: <code>revision="v3.2"</code> … <code>"v1"</code>
            </p>
          </div>
        </ChapterFoot>
      </div>
    </article>
  );
}

/* ==================================================================
   02 · Megazeka-Sayı — Türkçe sayı normalleştirici
================================================================== */

function ModelSayi() {
  const m = SAYI;
  const itnRows: [string, ReactNode][] = [
    ["toplam bin iki yüz elli lira elli kuruş", "toplam 1.250,50 TL"],
    ["yüzde on iki buçuk indirim", "%12,5 indirim"],
    ["saat on dört otuzda görüşelim", "saat 14.30’da görüşelim"],
    ["sekiz kasım iki bin yirmi altıda doğdu", "8 Kasım 2026’da doğdu"],
    [
      "akşam yemeğini yedi",
      <>
        akşam yemeğini yedi <span className="itn-row__keep">(değişmez)</span>
      </>,
    ],
  ];

  return (
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              Yedi’nin sayı mı,
              <br />
              <em>fiil mi</em> olduğunu
              <br />
              bağlamdan çıkarır.
            </>
          }
        >
          <p>
            Megazeka-Sayı, ses tanıma sistemlerinin sözle yazdığı sayıları TDK kurallarına uygun
            rakam biçimine çevirir; sayı olmayan metne dokunmamaya çalışır.
          </p>
          <p>
            Asıl zorluk bağlamı ayırt etmek: “yedi” hem sayı hem fiil olabilir, “ona” hem 10 hem
            zamir. Bağlama bakmayan bir kural sistemi “yemeğini 7” yazar.
          </p>
        </ChapterLead>

        <div className="context-grid ">
          <div className="context-cell">
            <span className="context-cell__tag">sayı</span>
            <p className="context-cell__big" aria-hidden="true">
              7
            </p>
            <p className="context-cell__quote">“toplam yedi lira”</p>
          </div>
          <div className="context-cell context-cell--verb">
            <span className="context-cell__tag">fiil</span>
            <p className="context-cell__big context-cell__big--italic" aria-hidden="true">
              yedi
            </p>
            <p className="context-cell__quote">
              “akşam yemeğini yedi” <span className="context-cell__keep">değişmez</span>
            </p>
          </div>
        </div>

        <Panel className="itn-panel">
          <ModuleLabel aside="gelen → çıkan">Sözden rakama</ModuleLabel>
          <ul className="itn-list">
            {itnRows.map(([input, output], index) => (
              <li className="itn-row" key={index}>
                <span className="itn-row__in">{input}</span>
                <span className="itn-row__arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
                <span className="itn-row__out">{output}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="module-gap grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ModuleLabel>Sonuç</ModuleLabel>
            <p className="big-ratio">
              602<span>/627</span>
            </p>
            <p className="big-ratio__caption">
              elle etiketlenmiş gerçek cümlenin <strong>tamamı doğru</strong>. v2.5’te bu sayı
              590’dı.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ModuleLabel aside="v3.0 · koruma filtresiyle">Ölçüm titizliği</ModuleLabel>
            <ul className="score-notes">
              <li>
                <strong>189/198</strong> — yeni seçim kümesinde doğru{" "}
                <strong>(%95,5)</strong>.
              </li>
              <li>
                Yanlış dönüşüm oranı <strong>%9,2</strong>’den <strong>%5,0</strong>’e indi.
              </li>
              <li>
                Elle yazılmış gizli küme 3’te tam eşleşme <strong>%97,6</strong>.
              </li>
            </ul>
          </div>
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Sözle yazılmış sayıları rakama çevirme (ITN)"],
                [
                  "Taban model",
                  <span key="base">
                    <code>google/byt5-base</code> + LoRA (r=32)
                  </span>,
                ],
                ["Sürüm", "v3.0"],
                ["Veri", "142.439 eğitim satırı"],
                ["Eğitim", "9.000 adım; RTX 4060’ta yaklaşık 3 sa 40 dk"],
                ["Lisans", "Kod ve LoRA MIT; taban Apache-2.0; Common Voice CC0-1.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock title="Veri nasıl kuruldu?">
              <ul className="note-list">
                <li>
                  Satırların çoğu sentetik ve ters yönde üretildi: önce doğru cümle yazıldı, sonra
                  sözlü biçime çevrildi.
                </li>
                <li>
                  Satırların yaklaşık <strong>%38’i</strong> hiç değişmemesi gereken cümlelerden
                  oluşur.
                </li>
                <li>
                  Koruma filtresi, sayı dışında bir sözcüğün değiştiği bölgeleri geri alır.
                </li>
              </ul>
            </NoteBlock>
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-sayi" },
                {
                  label: "Model",
                  href: "https://huggingface.co/pandakingpunc/megazeka-sayi-byt5-tr-itn",
                },
                {
                  label: "Veri",
                  href: "https://huggingface.co/datasets/pandakingpunc/megazeka-sayi-tr-itn-pairs",
                },
              ]}
            />
          </div>
        </ChapterFoot>
      </div>
    </article>
  );
}

/* ==================================================================
   03 · Megazeka-Denklem — kara tahta
================================================================== */

function ModelDenklem() {
  const m = DENKLEM;

  return (
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              Bilineni yerine koyar,
              <br />
              <em>bilinmeyeni bulur.</em>
            </>
          }
        >
          <p>
            Megazeka-Denklem, bir bilinmeyenli birinci dereceden denklemleri Türkçe ve adım adım
            çözer. Her çözüm aynı sırayı izler: denklem → numaralı adımlar (ara hesaplar görünür) →
            bilinmeyeni yerine koyarak sağlama → sonuç.
          </p>
          <p>
            Bazen soru bir cümlenin içine karışır:{" "}
            <span className="math">“bunu çözer misin 3(x+53)=4(x+62)”</span>.
          </p>
        </ChapterLead>

        <div className="chalk ">
          <ModuleLabel aside="örnek soru">Biçim örneği</ModuleLabel>

          <p className="chalk__prompt">
            <span className="chalk__prompt-mark" aria-hidden="true">
              ›
            </span>
            bunu çözer misin 3(x+53)=4(x+62)
          </p>

          <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <ol className="chalk__steps lg:col-span-7">
              <li>
                <span className="step-index" aria-hidden="true">
                  01
                </span>
                <span>
                  Parantezleri dağıt: <span className="math">3x + 159 = 4x + 248</span>
                </span>
              </li>
              <li>
                <span className="step-index" aria-hidden="true">
                  02
                </span>
                <span>
                  Bilinmeyenleri bir tarafa, sayıları öbür tarafa:{" "}
                  <span className="math">3x − 4x = 248 − 159</span>
                </span>
              </li>
              <li>
                <span className="step-index" aria-hidden="true">
                  03
                </span>
                <span>
                  Sadeleştir: <span className="math">−x = 89</span>
                </span>
              </li>
              <li>
                <span className="step-index" aria-hidden="true">
                  04
                </span>
                <span>
                  Sonuç: <span className="math">x = −89</span>
                </span>
              </li>
            </ol>

            <div className="chalk__result lg:col-span-5">
              <p className="chalk__result-label">Sağlama</p>
              <p className="chalk__answer" aria-hidden="true">
                x = −89
              </p>
              <p className="chalk__check">
                <span className="math">x = −89</span> için sol taraf{" "}
                <span className="math">3·(−36) = −108</span>, sağ taraf{" "}
                <span className="math">4·(−27) = −108</span>. Eşit.
              </p>
            </div>
          </div>

          <p className="chalk__caption">
            Buradaki adımlar, anlatılan çözüm sırasını göstermek için burada çözüldü.
          </p>
        </div>

        <div className="module-gap">
          <ModuleLabel aside="numaralı adımlar · sağlama · sonuç">Ölçüm</ModuleLabel>
          <DataTable
            caption="Megazeka-Denklem sonuçları: ilk deneme ve v1.0 karşılaştırması."
            head={["Küme", "İlk deneme", "v1.0"]}
            highlight={[2]}
            rows={[
              ["Test A: 500 denklem", "497/500", "498/500"],
              ["Test A: sağlama hesabı doğru", "%90,4", "%97,3"],
              ["Test B: 600 denklem (yeni tipler, sözel)", "—", "600/600"],
              ["Elle yazılmış 24 dağılım dışı soru", "22/24", "24/24"],
            ]}
          />
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Birinci dereceden denklemleri Türkçe, adım adım çözme"],
                [
                  "Taban model",
                  <span key="base">
                    <code>Qwen2.5-1.5B-Instruct</code> (4-bit, Unsloth) + LoRA
                  </span>,
                ],
                ["Sürüm", "v1.0"],
                ["Eğitim", "RTX 4060’ta yaklaşık 65 dk"],
                ["Lisans", "Kod MIT; adaptör Apache-2.0; veri CC0-1.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock
              title="Dürüst notlar"
              items={[
                <>
                  <strong>Sağlamaya körü körüne güvenmeyin.</strong> Model zor bir hesapta
                  yanılınca da sağlamayı “çözüm doğru” diye bitirebiliyor.
                </>,
                <>Sağlama hatalarının çoğu kesirli cevaplarda çıkıyor.</>,
                <>Veri tek bir anlatım kalıbından üretildi.</>,
              ]}
            />
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-denklem" },
                {
                  label: "Model",
                  href: "https://huggingface.co/pandakingpunc/megazeka-denklem-qwen2.5-1.5b-tr",
                },
                {
                  label: "Veri",
                  href: "https://huggingface.co/datasets/pandakingpunc/megazeka-denklem-tr-steps",
                },
              ]}
            />
          </div>
        </ChapterFoot>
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
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              Ortak paydayı anlatır,
              <br />
              <em>işlemi bitirir.</em>
            </>
          }
        >
          <p>
            Megazeka-Kesir, kesir işlemlerini ve sözel kesir problemlerini Türkçe, adım adım çözer.
            Modele <code>3/4+1/2</code> yazdığınızda ortak paydayı Türkçe anlatır, ara işlemleri
            gösterir ve <strong>Sonuç: 5/4</strong> satırıyla bitirir.
          </p>
          <p>
            “Beşte üç kilo yoğurdun yarısı kaç kilo?” gibi sözel problemlerde önce sözcükleri
            kesre, sonra soruyu işleme çevirir.
          </p>
        </ChapterLead>

        <div className="fraction-show ">
          <ModuleLabel aside="girdi 3/4 + 1/2">Bir kesrin portresi</ModuleLabel>
          <p className="sr-only">
            Üç bölü dört artı bir bölü iki eşittir beş bölü dört. Sonuç: beş bölü dört.
          </p>
          <div className="fraction-show__expr" aria-hidden="true">
            <Fraction num="3" den="4" label="üç bölü dört" />
            <span className="fraction-show__op">+</span>
            <Fraction num="1" den="2" label="bir bölü iki" />
            <span className="fraction-show__op fraction-show__op--arrow">→</span>
            <Fraction num="5" den="4" label="beş bölü dört" />
          </div>
          <p className="fraction-show__result">
            Sonuç: <strong>5/4</strong>
          </p>
        </div>

        <div className="module-gap">
          <ModuleLabel aside="v2.0 kör sınav · kaydedilmiş çıktılar">Sorular</ModuleLabel>
          <DataTable
            caption="Megazeka-Kesir v2.0 örnek soruları ve son değerleri."
            head={["Soru", "Son değer"]}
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
        </div>

        <div className="module-gap grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ModuleLabel>Kör sınav</ModuleLabel>
            <p className="big-ratio">%99,2</p>
            <p className="big-ratio__caption">
              Yeni <strong>120</strong> soruluk kör sınavda <strong>119</strong> doğru son değer
              (v1.0: 103/120).
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ModuleLabel aside="v2.0">Öne çıkanlar</ModuleLabel>
            <ul className="score-notes">
              <li>
                <strong>112/113</strong> — eğitimdeki işlem yapılarıyla çakışan 7 soru çıkarılınca.
                <span className="score-notes__sub">v1.0 (Qwen2.5-1.5B): 97/113.</span>
              </li>
              <li>
                <strong>115/120 (%95,8)</strong> — önceki 120 soruluk kör sınavda (v1.0: 103/120).
              </li>
              <li>
                <strong>24/24</strong> — yeni sınavın yalnız sembollü 24 sorusunda; iki sınavda
                Türkçe dışı yanıt 0.
              </li>
              <li>
                <strong>14 → 1</strong> — yeni sınavda yanlış ara eşitlik içeren yanıt sayısı
                (önceki sınavda 20 → 2).
              </li>
            </ul>
          </div>
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Kesir işlemleri ve sözel kesir problemleri"],
                [
                  "Taban model",
                  <span key="base">
                    <code>unsloth/Qwen3.5-4B</code> (4-bit) + QLoRA
                  </span>,
                ],
                ["Sürüm", "v2.0"],
                [
                  "Eğitim",
                  "18.000 örnek × 2 geçiş; r=16, alfa=32; Colab Pro L4’te yaklaşık 3 sa",
                ],
                ["Lisans", "Kod MIT; adaptör Apache-2.0; veri CC0-1.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock
              title="Dikkat"
              items={[
                <>
                  İki kör sınavdaki 240 sorunun <strong>6’sında</strong> yanlış son değer verildi;
                  dördü sözel problemde yanlış işlem seçimi (ör. bölmeyi ters kurma).
                </>,
                <>
                  Yanlış ara eşitlik yeni sınavda 1, önceki sınavda 2 yanıta indi; yine de öğrenciye
                  örnek gösterirken işlemi ve ara satırları kontrol edin.
                </>,
              ]}
            />
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-kesir" },
                {
                  label: "Model",
                  href: "https://huggingface.co/pandakingpunc/megazeka-kesir-tr",
                },
                {
                  label: "Veri",
                  href: "https://huggingface.co/datasets/pandakingpunc/megazeka-kesir-tr-steps",
                },
              ]}
            />
            <p className="mono-note">
              Önceki sürüm: <code>revision="v1.0"</code> (Qwen2.5-1.5B, 103/120)
            </p>
          </div>
        </ChapterFoot>
      </div>
    </article>
  );
}

/* ==================================================================
   05 · Megazeka-Dikte — kayıt odası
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

  const werRows: { label: string; value: number; shown: string }[] = [
    { label: "kor1", value: 0.070, shown: "0,070" },
    { label: "kor2", value: 0.073, shown: "0,073" },
    { label: "kor2 · kendini düzeltme", value: 0.136, shown: "0,136" },
    { label: "v1.6 · sentetik test", value: 0.013, shown: "0,013" },
  ];

  return (
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              Dağınık konuşmayı
              <br />
              <em>temiz bir cümleye</em>
              <br />
              indirir.
            </>
          }
        >
          <p>
            Megazeka-Dikte, Whisper ve Windows dikte gibi araçların ürettiği ham metindeki dolgu
            sözlerini (“ıı”, “şey”, “yani”), takılmaları, tekrarları ve yarım kalan kelimeleri
            temizler.
          </p>
          <p>
            Konuşan “yok”, “pardon”, “boş ver onu sil” diyerek fikrini değiştirdiğinde son kararı
            bırakır. Anlamı ve tonu koruyarak yazımı ve noktalamayı düzeltir.
          </p>
          <p>
            Kullanıcı notuyla yanlış duyulan adların doğru yazımını öğretebilirsiniz: “Klod Kod
            dersem Claude Code”.
          </p>
        </ChapterLead>

        <Panel className="dictation-panel">
          <ModuleLabel aside="söylenen → v1.6 çıktısı">Dikte provası</ModuleLabel>
          <ol className="dictation-list">
            {dictations.map((row, index) => (
              <li className="dictation-row" key={index}>
                <div className="dictation-row__raw">
                  <span className="dictation-row__tag">söylenen</span>
                  <p>
                    {row.raw}
                    {row.note ? (
                      <span className="dictation-row__note"> ({row.note})</span>
                    ) : null}
                  </p>
                </div>
                <span className="dictation-row__arrow" aria-hidden="true">
                  <ArrowDown />
                </span>
                <div className="dictation-row__clean">
                  <span className="dictation-row__tag">v1.6</span>
                  <p>{row.clean}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="dictation-panel__foot">
            Notlar böyle çalışır: yanlış duyulan adın doğrusunu yazarsınız, model metni ona göre
            düzeltir. <span className="muted">“Klod Kod dersem Claude Code.”</span>
          </p>
        </Panel>

        <div className="module-gap grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ModuleLabel>WER</ModuleLabel>
            <p className="big-ratio">0,073</p>
            <p className="big-ratio__caption">
              kor2 kör kümesi. <span className="muted">Düşük olan iyi.</span>
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ModuleLabel aside="kelime hata oranı · düşük iyi">Ölçüm</ModuleLabel>
            <ul className="wer-bars">
              {werRows.map((row) => (
                <li className="wer-bar" key={row.label}>
                  <span className="wer-bar__label">{row.label}</span>
                  <span className="wer-bar__track" aria-hidden="true">
                    <span
                      className="wer-bar__fill"
                      style={{ width: `${Math.min(100, (row.value / 0.2) * 100)}%` }}
                    />
                  </span>
                  <span className="wer-bar__value">{row.shown}</span>
                </li>
              ))}
            </ul>
            <p className="muted-caption">
              5 gerçek dikte kümesinde WER <strong>0,141–0,177</strong> arasında (ortalama{" "}
              <strong>0,155</strong>). Kişisel gerçek kümelerde not terimlerinin{" "}
              <strong>82/86</strong>’sı doğru yazıldı (ör. <strong>12/12</strong>,{" "}
              <strong>24/25</strong>).
            </p>
          </div>
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Dikte metnini temizleme"],
                [
                  "Taban model",
                  <span key="base">
                    <code>Qwen3.5-4B</code> + QLoRA (r=16, alfa=32)
                  </span>,
                ],
                ["Sürüm", "v1.6"],
                [
                  "Eğitim",
                  "14.672 sentetik örnek; Colab L4’te 1.834 adım; 2 sa 24 dk",
                ],
                ["Lisans", "Kod MIT; v1.6 veri ve ağırlık CC BY-NC-SA 4.0; taban Apache-2.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock
              title="Dürüst notlar"
              items={[
                <>
                  Sayıya boşluksuz bitişik kısaltma notlarında (ör. QN4) eşleşme kaçabiliyor.
                </>,
                <>
                  Metin sonundaki anlamlı “Unuttum.” gibi ifadeler bazen silme komutu sanılabiliyor.
                </>,
                <>Yaklaşık 150 kelimeden uzun dikteleri parçalara bölün.</>,
              ]}
            />
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-dikte" },
                { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-dikte-tr" },
                { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-dikte-tr-GGUF" },
                {
                  label: "Veri",
                  href: "https://huggingface.co/datasets/pandakingpunc/megazeka-dikte-tr-pairs",
                },
                {
                  label: "Windows uygulaması",
                  href: "https://github.com/pandakingpunc/megazeka-dikte-app",
                },
              ]}
            />
          </div>
        </ChapterFoot>
      </div>
    </article>
  );
}

/* ==================================================================
   06 · Megazeka-Pi — çember ve daire
================================================================== */

function ModelPi() {
  const m = PI;

  return (
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              π’yi kafasına göre
              <br />
              <em>seçmez.</em>
            </>
          }
        >
          <p>
            Megazeka-Pi, çember ve daire problemlerini adım adım çözer. Soruda verilenleri, isteneni
            ve formülü ayırır; ara işlemleri tek satırlık eşitliklerle yazar ve{" "}
            <strong>Cevap:</strong> satırıyla bitirir.
          </p>
          <p>
            Temel kuralı şudur: soru π için bir değer veriyorsa (<code>3</code>, <code>3,14</code>,{" "}
            <code>22/7</code>) yalnızca o değeri kullanır. Değer verilmemişse sonucu π cinsinden
            bırakır (<span className="math">36π cm²</span>) ve π’yi kendi seçtiği bir sayıyla
            değiştirmez.
          </p>
        </ChapterLead>

        <div className="pi-rule ">
          <div className="pi-rule__glyph" aria-hidden="true">
            π
          </div>
          <div className="pi-rule__copy">
            <ModuleLabel aside="değişmeyen kural">π kuralı</ModuleLabel>
            <p className="pi-rule__lead">
              Değer verildiyse yalnızca onu kullanır; verilmediyse π’yi yerinde bırakır.
            </p>
            <p className="pi-rule__text">
              Kendi seçtiği bir sayıyla değiştirmez. Tüm kümelerde π kuralı ihlali:{" "}
              <strong>0</strong>.
            </p>
          </div>
          <svg className="pi-figure" viewBox="0 0 200 200" aria-hidden="true">
            <path
              d="M100 100 L100 28 A72 72 0 0 1 162.35 136 Z"
              fill="var(--accent)"
              fillOpacity="0.1"
            />
            <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M100 100 L100 28" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M100 100 L162.35 136" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path
              d="M100 28 A72 72 0 0 1 162.35 136"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="100" cy="100" r="2.8" fill="currentColor" />
            <text x="110" y="66" className="pi-figure__label">
              r
            </text>
            <text x="120" y="126" className="pi-figure__label">
              120°
            </text>
          </svg>
        </div>

        <div className="module-gap">
          <ModuleLabel aside="17 soru türünden dördü">Örnekler</ModuleLabel>
          <DataTable
            caption="Megazeka-Pi örnek soruları ve Cevap satırları."
            head={["Soru", "Cevap:"]}
            rows={[
              ["Yarıçapı 7 cm olan dairenin alanı kaç cm²’dir? (π = 3)", "147 cm²"],
              ["r = 6 cm olan dairenin alanı?", "36π cm²"],
              [
                "Yarıçapı 9 cm ve merkez açısı 120° olan dilimin çevresi? (π cinsinden)",
                "6π + 18 cm",
              ],
              [
                "Yarıçapı 12 m havuzun etrafına 2 m yol; yolun alanı? (π = 3)",
                "156 m²",
              ],
            ]}
          />
        </div>

        <div className="module-gap">
          <ModuleLabel aside="kör kümeler · sentetik test">Ölçüm</ModuleLabel>
          <DataTable
            caption="Megazeka-Pi sonuçları: taban model ve v1.0 karşılaştırması."
            head={["Küme", "Taban (katı)", "v1.0"]}
            highlight={[2]}
            rows={[
              ["Kör gercek1: 120 elle yazılmış soru", "1/120", "118/120"],
              ["Kör: eğitimle ortak işlem yapısı olmayan 56 soru", "—", "56/56"],
              ["Sentetik test: 1.000", "—", "995/1000"],
            ]}
          />
          <div className="after-table ">
            <p>
              <strong>π kuralı ihlali tüm kümelerde 0.</strong> Kör testte denetlenen 368 ara
              eşitliğin hepsi doğru.
            </p>
            <p>
              Taban model matematiğin çoğunu zaten biliyor: esnek okumayla kör testte en az
              86/120. v1.0’ın asıl kazancı biçim, π kuralına uyum ve tutarlılık.
            </p>
          </div>
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Çember ve daire problemleri, π kuralıyla"],
                [
                  "Taban model",
                  <span key="base">
                    <code>unsloth/Qwen3.5-4B</code> + 4-bit QLoRA (r=16, alfa=32)
                  </span>,
                ],
                [
                  "Eğitim",
                  "20.000 doğrulanmış sentetik örnek; 2.500 adım; Colab Pro L4’te yaklaşık 78 dk",
                ],
                ["Sürüm", "v1.0"],
                ["Lisans", "Kod MIT; adaptör Apache-2.0; veri CC0-1.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock title="Kapsam">
              <p>
                <strong>17 soru türü:</strong> çap/yarıçap, çevre, alan, ters sorular, dilim, yay,
                halka, yarım/çeyrek daire, sözel tekerlek/pizza/çit/saat problemleri.
              </p>
              <p className="note-block__out">
                <strong>Kapsam dışı:</strong> taralı alan, birim çevirme, akrep soruları.
              </p>
            </NoteBlock>
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-pi" },
                { label: "Model", href: "https://huggingface.co/pandakingpunc/megazeka-pi-tr" },
                {
                  label: "Veri",
                  href: "https://huggingface.co/datasets/pandakingpunc/megazeka-pi-tr-steps",
                },
              ]}
            />
          </div>
        </ChapterFoot>
      </div>
    </article>
  );
}

/* ==================================================================
   07 · Megazeka-SVG — beta, hedefe ulaşılamadı
================================================================== */

type Failure = {
  name: string;
  result: string;
  target: ReactNode;
  actual: ReactNode;
};

const STAR_TARGET =
  "M50 14 L59.31 39.06 L86.14 40.26 L65.22 56.94 L72.34 82.74 L50 68 L27.66 82.74 L34.78 56.94 L13.86 40.26 L40.69 39.06 Z";

const failures: Failure[] = [
  {
    name: "kalp",
    result: "oval",
    target: (
      <path
        d="M50 86 C18 62 8 42 20 27 C31 14 46 20 50 32 C54 20 69 14 80 27 C92 42 82 62 50 86 Z"
        fill="currentColor"
      />
    ),
    actual: (
      <ellipse
        cx="50"
        cy="52"
        rx="30"
        ry="36"
        fill="currentColor"
        transform="rotate(-8 50 52)"
      />
    ),
  },
  {
    name: "ok",
    result: "üçgen",
    target: <path d="M10 42 H56 V22 L90 50 L56 78 V58 H10 Z" fill="currentColor" />,
    actual: <path d="M22 20 L86 52 L26 82 Z" fill="currentColor" />,
  },
  {
    name: "yıldız",
    result: "parçalanmış yıldız",
    target: <path d={STAR_TARGET} fill="currentColor" />,
    actual: (
      <>
        <path d="M50 14 L61 39 L43 37 Z" fill="currentColor" />
        <path d="M86 40 L64 56 L79 72 Z" fill="currentColor" />
        <path d="M22 44 L43 56 L30 77 Z" fill="currentColor" />
        <path d="M54 64 L57 69 L52 67 Z" fill="currentColor" />
      </>
    ),
  },
];

function ModelSvg() {
  const m = SVG;

  return (
    <article id={m.id} className="chapter" data-theme={m.theme} style={chapterVars(m)} aria-labelledby={`${m.id}-baslik`}>
      <div className="shell chapter__shell">
        <ChapterHeader member={m} />

        <ChapterLead
          tagline={
            <>
              Denendi, olmadı.
              <br />
              <em>Bunu saklamıyoruz.</em>
            </>
          }
        >
          <p>
            Megazeka-SVG, <code>google/gemma-4-E4B-it</code> modeline görselden ve yazıdan SVG
            çizmeyi öğretme denemesi.
          </p>
          <p>
            Model görseldeki rengi ve konumu buluyor ama biçimi tutturamıyor. 50 test görselinde ön
            plan IoU 0,30: kalp ovale dönüşüyor, ok üçgen oluyor, yıldız parçalanıyor. Yazıdan
            SVG’de taban modelin bile gerisinde.
          </p>
          <p>
            Projeye artık kaynak ayrılmıyor. Kod, veri hattı, ödül fonksiyonları ve hazır ama
            çalıştırılmamış v1.3 eğitimi açık.
          </p>
        </ChapterLead>

        <Panel className="svg-fail">
          <ModuleLabel aside="şematik: hedef ve tutturamadığı biçim">Nerede tökezledi?</ModuleLabel>
          <div className="svg-fail__grid">
            {failures.map((failure) => (
              <div className="failure" key={failure.name}>
                <p className="failure__caption">
                  {failure.name} <span aria-hidden="true">→</span> {failure.result}
                </p>
                <div className="failure__pair">
                  <div className="failure__stage failure__stage--target">
                    <span className="failure__tag">hedef</span>
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      {failure.target}
                    </svg>
                  </div>
                  <span className="failure__arrow" aria-hidden="true">
                    <ArrowRight />
                  </span>
                  <div className="failure__stage failure__stage--result">
                    <span className="failure__tag">v1.2</span>
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      {failure.actual}
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="svg-fail__foot">
            Şematik anlatım: hedefteki biçim ile v1.2’nin biçimi tutturamaması. Çıktı 128×128
            tuvalde yalnızca <code>&lt;path&gt;</code> öğelerinden oluşur.
          </p>
        </Panel>

        <div className="module-gap">
          <ModuleLabel aside="v1.2 + döngü kesici">Ölçüm</ModuleLabel>
          <DataTable
            caption="Megazeka-SVG sonuçları: taban E4B ve v1.2 + döngü kesici karşılaştırması."
            head={["Metrik", "Taban E4B", "v1.2 + döngü kesici"]}
            rows={[
              ["Geçerli XML / render oranı", "%86 / %85", <strong key="v">%100 / %100</strong>],
              ["Görselden SVG SSIM", "0,363", <strong key="v">0,541</strong>],
              ["Yazıdan SVG CLIP", <strong key="b">0,288</strong>, "0,267"],
              ["Yazıdan SVG medyan uzunluk", "—", <strong key="v">171 token</strong>],
            ]}
          />
        </div>

        <div className="module-gap grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ModuleLabel>Sürümler</ModuleLabel>
            <div className="prose">
              <p>
                v1 ve v1.1’de 16.000 kanonik SVG ile SFT yapıldı. Döngü kesici, render oranını
                %100’e çıkardı. v1.2’de render + CLIP ödüllü GRPO kullanıldı. v1.3 için görsel
                ödüllü (IoU, renk, kenar) GRPO hazırlandı ama çalıştırılmadı.
              </p>
            </div>
          </div>
        </div>

        <ChapterFoot>
          <div className="lg:col-span-5">
            <ModuleLabel>Künye</ModuleLabel>
            <FactList
              items={[
                ["Görev", "Görselden ve yazıdan SVG çizme"],
                [
                  "Taban model",
                  <span key="base">
                    <code>google/gemma-4-E4B-it</code> + LoRA
                  </span>,
                ],
                ["Sürüm", "v1.2 (beta)"],
                ["Durum", "Hedefe ulaşılamadı; projeye artık kaynak ayrılmıyor."],
                ["Çıktı", "128×128 tuval; yalnızca <path> öğeleri"],
                ["Lisans", "Kod MIT; LoRA ve GGUF Apache-2.0"],
              ]}
            />
          </div>

          <div className="lg:col-span-7">
            <NoteBlock
              title="Açık kalanlar"
              items={[
                <>Kod, veri hattı ve ödül fonksiyonları açık.</>,
                <>
                  v1.3 için görsel ödüllü (IoU, renk, kenar) GRPO hazırlandı ama çalıştırılmadı.
                </>,
              ]}
            />
            <LinkRow
              links={[
                { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-svg" },
                { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-svg" },
                {
                  label: "GGUF + mmproj",
                  href: "https://huggingface.co/pandakingpunc/megazeka-svg-GGUF",
                },
                {
                  label: "Masaüstü uygulaması",
                  href: "https://github.com/pandakingpunc/megazeka-svg-app",
                },
              ]}
            />
          </div>
        </ChapterFoot>
      </div>
    </article>
  );
}

/* ==================================================================
   Uzmanlar section
================================================================== */

export function Chapters() {
  return (
    <section id="uzmanlar" className="chapters-group" aria-labelledby="uzmanlar-baslik">
      <div className="chapters-intro">
        <div className="shell">
          <header className="chapters-intro__head ">
            <p className="eyebrow">
              <span className="eyebrow__no">02</span>
              Uzmanlar
            </p>
            <div className="chapters-intro__grid">
              <h2 id="uzmanlar-baslik" className="section-title">
                Yedi dosya.{" "}
                <br />
                <em>Yedi dürüst ölçüm.</em>
              </h2>
              <p className="chapters-intro__lead">
                Her uzman için önce iş, sonra kanıt, en sonda da sınırlar geliyor. Aşağıdaki
                sayılar kaydedilmiş değerlendirmelerden; ölçülmemiş olanı ölçülmüş gibi
                anlatmıyoruz.
              </p>
            </div>
          </header>
        </div>
      </div>

      <ModelMegazeka />
      <ModelSayi />
      <ModelDenklem />
      <ModelKesir />
      <ModelDikte />
      <ModelPi />
      <ModelSvg />
    </section>
  );
}
