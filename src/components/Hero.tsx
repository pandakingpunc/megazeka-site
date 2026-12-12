import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AUTHOR, MODELS, type ModelEntry } from "../data/models";

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export function Hero() {
  const [hovered, setHovered] = useState<ModelEntry | null>(null);

  const cx = 260;
  const cy = 260;
  const ringR = 152;

  const nodes = MODELS.map((m) => ({
    model: m,
    pos: polarToCartesian(cx, cy, ringR, m.angle),
    labelPos: polarToCartesian(cx, cy, 224, m.angle),
  }));

  const polygonPoints = nodes.map((n) => `${n.pos.x.toFixed(1)},${n.pos.y.toFixed(1)}`).join(" ");

  const ticks = Array.from({ length: 72 }, (_, i) => {
    const deg = i * 5;
    const isMajor = i % 6 === 0;
    const p1 = polarToCartesian(cx, cy, 194, deg);
    const p2 = polarToCartesian(cx, cy, isMajor ? 184 : 189, deg);
    return { p1, p2, isMajor, deg };
  });

  return (
    <section id="kapak" className="relative border-b border-ink">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top folio metadata line */}
        <div className="py-4 border-b border-rule flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-mono text-[0.68rem] tracking-[0.09em] uppercase text-ink-muted">
          <span>Atölye Monografisi · Türkçe Küçük Modeller</span>
          <span className="hidden sm:inline">Levha I–VII &amp; Ek Zincir</span>
          <span>
            {AUTHOR.name} ·{" "}
            <a
              href={AUTHOR.orcidUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-vermilion transition-colors"
            >
              ORCID {AUTHOR.orcid}
            </a>
          </span>
        </div>

        {/* Asymmetric editorial masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-12 sm:py-16 lg:py-20">
          {/* Left typography column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-vermilion" />
              <span className="font-mono text-[0.7rem] tracking-[0.12em] uppercase text-vermilion">
                Çevrimdışı · Yerel · Tekrarlanabilir
              </span>
            </div>

            <h1 className="font-display text-[clamp(3.8rem,9.8vw,8.6rem)] leading-[0.89] tracking-[-0.035em] font-light text-ink">
              <span className="block">Mega</span>
              <span className="block pl-[0.08em] italic font-normal">
                Zeka
                <span
                  className="inline-block w-[0.13em] h-[0.13em] rounded-full bg-vermilion align-baseline ml-[0.08em]"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="font-editorial text-[clamp(1.25rem,2.2vw,1.72rem)] leading-[1.36] text-ink-soft mt-7 max-w-[34ch] font-light">
              Türkçe için <em className="italic text-ink">belirli bir işi iyi yapmak</em> üzere
              eğitilmiş küçük modellerden oluşan bir aile.
            </p>

            <div className="mt-7 pt-6 border-t border-rule max-w-[54ch] space-y-3 text-[0.95rem] leading-[1.68] text-ink-soft">
              <p>
                Modeller yerelde <span className="font-mono text-[0.84rem] text-ink">RTX 4060 (8 GB)</span>{" "}
                ya da <span className="font-mono text-[0.84rem] text-ink">Colab Pro L4</span>&rsquo;te
                eğitildi. Ağırlıkları indirdikten sonra çevrimdışı çalışırlar; ücretli bir yapay zekâ
                API&rsquo;si kullanmazlar.
              </p>
              <p className="text-ink-muted text-[0.9rem]">
                Her depoda kod, değerlendirme kümeleri, kaydedilmiş ham çıktılar ve ölçümü
                tekrarlama komutları bulunur — sınırları ve başarısız deneyleriyle birlikte.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#megazeka"
                className="inline-flex items-center gap-2.5 bg-ink text-paper px-5 py-3 font-mono text-[0.74rem] tracking-[0.08em] uppercase hover:bg-vermilion transition-colors"
              >
                <span>Levhaları incele</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href="#fihrist"
                className="inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-[0.74rem] tracking-[0.08em] uppercase text-ink hover:border-vermilion hover:text-vermilion transition-colors"
              >
                <span>Aile dökümü</span>
              </a>
              <a
                href={AUTHOR.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[0.72rem] tracking-[0.04em] text-ink-muted hover:text-ink link-editorial py-1"
              >
                <span>github/{AUTHOR.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right interactive drafting compass plate */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <figure className="w-full max-w-[490px] relative select-none">
              <svg
                viewBox="-12 -4 544 528"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Mega Zeka ailesindeki yedi modeli gösteren etkileşimli pergel levhası"
              >
                {/* Corner registration crop marks */}
                <g stroke="#9A9284" strokeWidth="0.9" fill="none">
                  <path d="M12 28 L12 12 L28 12" />
                  <path d="M492 12 L508 12 L508 28" />
                  <path d="M12 492 L12 508 L28 508" />
                  <path d="M492 508 L508 508 L508 492" />
                </g>

                {/* Whisper-slow rotating outer degree ring */}
                <g className="orbit-slow" opacity="0.72">
                  {ticks.map((t) => (
                    <line
                      key={t.deg}
                      x1={t.p1.x}
                      y1={t.p1.y}
                      x2={t.p2.x}
                      y2={t.p2.y}
                      stroke={t.isMajor ? "#433F37" : "#9A9284"}
                      strokeWidth={t.isMajor ? 0.9 : 0.55}
                    />
                  ))}
                </g>

                {/* Concentric drafting circles */}
                <circle
                  cx={cx}
                  cy={cy}
                  r="194"
                  fill="none"
                  stroke="#CFC6B4"
                  strokeWidth="0.8"
                  pathLength="1"
                  className="draw-line"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={ringR}
                  fill="none"
                  stroke="#191815"
                  strokeWidth="0.9"
                  pathLength="1"
                  className="draw-line"
                  style={{ animationDelay: "120ms" }}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r="112"
                  fill="none"
                  stroke="#CFC6B4"
                  strokeWidth="0.75"
                  strokeDasharray="3 4"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r="82"
                  fill="#F9F5EE"
                  stroke="#191815"
                  strokeWidth="0.85"
                />

                {/* Crosshair axes */}
                <g stroke="#CFC6B4" strokeWidth="0.65">
                  <line x1="52" y1={cy} x2="178" y2={cy} />
                  <line x1="342" y1={cy} x2="468" y2={cy} />
                  <line x1={cx} y1="52" x2={cx} y2="178" />
                  <line x1={cx} y1="342" x2={cx} y2="468" />
                </g>

                {/* Subtle heptagon connecting all 7 models */}
                <polygon
                  points={polygonPoints}
                  fill="rgba(30, 58, 95, 0.03)"
                  stroke="#1E3A5F"
                  strokeOpacity="0.28"
                  strokeWidth="0.8"
                  pathLength="1"
                  className="draw-line"
                  style={{ animationDelay: "260ms" }}
                />

                {/* Inner chord connecting Sayı (II) and Dikte (V) — the Asistan local chain */}
                <line
                  x1={nodes[1].pos.x}
                  y1={nodes[1].pos.y}
                  x2={nodes[4].pos.x}
                  y2={nodes[4].pos.y}
                  stroke="#B83227"
                  strokeOpacity={
                    hovered?.id === "megazeka-sayi" || hovered?.id === "megazeka-dikte" ? 0.7 : 0.22
                  }
                  strokeWidth="0.9"
                  strokeDasharray="4 4"
                  className="transition-all duration-300"
                />

                {/* Radial spokes + interactive station nodes */}
                {nodes.map(({ model, pos, labelPos }) => {
                  const isActive = hovered?.id === model.id;
                  const isHalted = model.status === "beta-halted";
                  const innerPt = polarToCartesian(cx, cy, 82, model.angle);

                  return (
                    <g key={model.id}>
                      <line
                        x1={innerPt.x}
                        y1={innerPt.y}
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isActive ? "#B83227" : "#CFC6B4"}
                        strokeWidth={isActive ? 1.3 : 0.65}
                        strokeDasharray={isHalted ? "2.5 3" : undefined}
                        className="transition-all duration-200"
                      />

                      <a
                        href={`#${model.id}`}
                        onMouseEnter={() => setHovered(model)}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(model)}
                        onBlur={() => setHovered(null)}
                        className="cursor-pointer focus:outline-none"
                        aria-label={`${model.index} ${model.name} — ${model.task}`}
                      >
                        {/* Generous hit target */}
                        <circle cx={pos.x} cy={pos.y} r="26" fill="transparent" />

                        {/* Outer halo ring on hover */}
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={isActive ? 22 : 17}
                          fill={isActive ? (isHalted ? "#EBD4CF" : "#191815") : "#F4EFE6"}
                          stroke={isActive ? "#B83227" : isHalted ? "#B83227" : "#191815"}
                          strokeWidth={isActive ? 1.5 : 1.1}
                          strokeDasharray={isHalted && !isActive ? "3 2" : undefined}
                          className="transition-all duration-200"
                        />

                        {/* Station glyph */}
                        <text
                          x={pos.x}
                          y={pos.y + 0.5}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="font-serif italic transition-colors duration-200"
                          fontSize={model.glyph.length > 1 ? "11.5" : "15"}
                          fill={
                            isActive
                              ? isHalted
                                ? "#B83227"
                                : "#F4EFE6"
                              : isHalted
                              ? "#B83227"
                              : "#191815"
                          }
                        >
                          {model.glyph}
                        </text>

                        {/* Outer Roman + short label */}
                        <text
                          x={labelPos.x}
                          y={labelPos.y - 5}
                          textAnchor="middle"
                          className="font-mono uppercase"
                          fontSize="8.5"
                          letterSpacing="1.2"
                          fill={isActive ? "#B83227" : "#6E685D"}
                        >
                          {model.roman} · {model.version.split(" ")[0]}
                        </text>
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 7}
                          textAnchor="middle"
                          className="font-serif"
                          fontSize="12.5"
                          fontWeight={isActive ? 600 : 400}
                          fill={isActive ? "#191815" : "#433F37"}
                        >
                          {model.shortName}
                        </text>
                      </a>
                    </g>
                  );
                })}

                {/* Engraved center medallion readout */}
                <g className="pointer-events-none">
                  {hovered ? (
                    <>
                      <text
                        x={cx}
                        y={cy - 34}
                        textAnchor="middle"
                        className="font-mono uppercase"
                        fontSize="8.5"
                        letterSpacing="1.5"
                        fill="#B83227"
                      >
                        LEVHA {hovered.index} · {hovered.version}
                      </text>
                      <text
                        x={cx}
                        y={cy - 10}
                        textAnchor="middle"
                        className="font-serif"
                        fontSize={hovered.name.length > 14 ? "13.5" : "16"}
                        fontWeight="500"
                        fill="#191815"
                      >
                        {hovered.name}
                      </text>
                      <line
                        x1={cx - 34}
                        y1={cy + 3}
                        x2={cx + 34}
                        y2={cy + 3}
                        stroke="#CFC6B4"
                        strokeWidth="0.8"
                      />
                      <text
                        x={cx}
                        y={cy + 22}
                        textAnchor="middle"
                        className="font-mono"
                        fontSize="10.5"
                        fill={hovered.status === "beta-halted" ? "#B83227" : "#1E3A5F"}
                      >
                        {hovered.headlineShort}
                      </text>
                      <text
                        x={cx}
                        y={cy + 40}
                        textAnchor="middle"
                        className="font-mono"
                        fontSize="8"
                        fill="#6E685D"
                      >
                        {hovered.baseModel.replace("google/", "").replace("unsloth/", "")}
                      </text>
                    </>
                  ) : (
                    <>
                      <text
                        x={cx}
                        y={cy - 28}
                        textAnchor="middle"
                        className="font-mono uppercase"
                        fontSize="8.5"
                        letterSpacing="1.8"
                        fill="#6E685D"
                      >
                        ŞEKİL 0.1
                      </text>
                      <text
                        x={cx}
                        y={cy - 2}
                        textAnchor="middle"
                        className="font-serif italic"
                        fontSize="24"
                        fill="#191815"
                      >
                        7 model
                      </text>
                      <line
                        x1={cx - 28}
                        y1={cy + 12}
                        x2={cx + 28}
                        y2={cy + 12}
                        stroke="#B83227"
                        strokeWidth="1"
                      />
                      <text
                        x={cx}
                        y={cy + 30}
                        textAnchor="middle"
                        className="font-mono uppercase"
                        fontSize="8"
                        letterSpacing="1.3"
                        fill="#6E685D"
                      >
                        + 1 yerel zincir
                      </text>
                    </>
                  )}
                </g>

                {/* Micro drafting annotations in corners */}
                <text
                  x="20"
                  y="498"
                  className="font-mono"
                  fontSize="7.8"
                  fill="#9A9284"
                  letterSpacing="0.8"
                >
                  II — V : ASİSTAN ZİNCİRİ
                </text>
                <text
                  x="500"
                  y="498"
                  textAnchor="end"
                  className="font-mono"
                  fontSize="7.8"
                  fill="#9A9284"
                  letterSpacing="0.8"
                >
                  VII : BETA / DURDURULDU
                </text>
              </svg>

              <figcaption className="mt-2 flex items-center justify-between font-mono text-[0.66rem] tracking-[0.05em] text-ink-muted border-t border-rule pt-2">
                <span>Şek. 0.1 — Aile pergel levhası</span>
                <span>Bir düğüme dokunun veya tıklayın</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom 4-column typographic specification strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-ink">
          <div className="py-5 pr-4 border-b lg:border-b-0 border-r border-rule">
            <div className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-muted">
              Kapsam
            </div>
            <div className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-ink mt-1">
              7 model <span className="italic text-ink-muted">+ 1 uygulama</span>
            </div>
            <div className="text-[0.78rem] text-ink-muted mt-1">
              Dil, matematik, görsel deney &amp; yerel asistan
            </div>
          </div>

          <div className="py-5 pl-4 lg:px-6 border-b lg:border-b-0 lg:border-r border-rule">
            <div className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-muted">
              Çalışma biçimi
            </div>
            <div className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-ink mt-1">
              %100 <span className="italic text-ink-muted">çevrimdışı</span>
            </div>
            <div className="text-[0.78rem] text-ink-muted mt-1">
              Ücretli yapay zekâ API&rsquo;si kullanmaz
            </div>
          </div>

          <div className="py-5 pr-4 lg:px-6 border-r border-rule">
            <div className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-muted">
              Eğitim donanımı
            </div>
            <div className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-ink mt-1">
              RTX 4060 <span className="italic text-ink-muted">&amp; L4</span>
            </div>
            <div className="text-[0.78rem] text-ink-muted mt-1">
              8 GB yerel GPU veya Colab Pro L4
            </div>
          </div>

          <div className="py-5 pl-4 lg:pl-6">
            <div className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-muted">
              Şeffaflık
            </div>
            <div className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-ink mt-1">
              Açık <span className="italic text-ink-muted">ham çıktı</span>
            </div>
            <div className="text-[0.78rem] text-ink-muted mt-1">
              Kod, test kümeleri &amp; tekrarlama komutları
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
