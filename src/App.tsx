import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  Check,
  ChevronDown,
  FileText,
  Lock,
  Smartphone,
  X,
} from 'lucide-react';
import {
  BONUSES,
  CURRICULUM_BLOCKS,
  EXAM_STATS,
  FAQ_ITEMS,
  IMAGES,
  MORE_TOPIC_CHIPS,
  RECOGNITION_ITEMS,
  TESTIMONIAL_IMAGES,
} from './data/content';
import {
  CHECKOUT_URLS,
  buildCheckoutUrl,
  getFormattedTodayPeru,
} from './utils/checkout';
import { SafeImage } from './components/SafeImage';
import { MapCarousel } from './components/MapCarousel';
import { UpgradeModal } from './components/UpgradeModal';
import { LegalModal, type LegalTab } from './components/LegalModal';

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#14707A]">
      {children}
    </p>
  );
}

export default function App() {
  const todayLabel = useMemo(() => getFormattedTodayPeru(), []);
  const completoHref = useMemo(
    () => buildCheckoutUrl(CHECKOUT_URLS.planCompleto),
    []
  );

  const [openBlockIndex, setOpenBlockIndex] = useState<number | null>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);

  const scrollToPlans = () => {
    const el = document.getElementById('planes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FBF6EC] text-[#2B2B2B] overflow-x-clip">
      {/* SECCIÓN 1 — BARRA SUPERIOR */}
      <div className="w-full bg-[#0F2B46] text-white px-4 py-2.5 text-center">
        <p className="text-xs sm:text-[13px] font-medium tracking-wide leading-snug">
          Precio de lanzamiento disponible hoy,{' '}
          <span className="font-bold text-[#E8A33D]">{todayLabel}</span>
        </p>
      </div>

      <main>
        {/* SECCIÓN 2 — HERO */}
        <section className="w-full bg-[#FBF6EC] px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <SectionEyebrow>NOMBRAMIENTO DOCENTE · EDICIÓN 2027</SectionEyebrow>

            <h1 className="mt-3 text-[32px] leading-[1.12] sm:text-5xl font-extrabold tracking-tight text-[#0F2B46]">
              +150 mapas visuales para el{' '}
              <span className="text-[#9A6206]">Nombramiento Docente</span> 2027
            </h1>

            <p className="mt-3 max-w-2xl mx-auto text-[13px] sm:text-sm font-semibold leading-snug text-[#14707A]">
              Temario completo por áreas de la prueba · Basado en la norma oficial
              2026–2027 (RVM 195-2026-MINEDU)
            </p>

            <p className="mt-4 max-w-2xl mx-auto text-[15px] sm:text-lg leading-relaxed text-[#2B2B2B]">
              Todo el temario de la Prueba Nacional, tema por tema: lo esencial,
              cómo lo preguntan y la clave del examen. Para docentes de Inicial,
              Primaria y Secundaria que se preparan para el concurso.
            </p>

            <div className="mt-7 sm:mt-8 mx-auto max-w-[560px]">
              <SafeImage
                src={IMAGES.heroProduct}
                alt="Colección de +150 mapas visuales para el Nombramiento Docente 2027"
                width={640}
                height={640}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-auto rounded-2xl mx-auto shadow-[0_14px_34px_rgba(15,43,70,0.12)]"
                fallbackLabel="+150 Mapas Visuales · Edición 2027"
              />
            </div>

            <div className="mt-7 sm:mt-8 flex flex-col items-center">
              <button
                type="button"
                onClick={scrollToPlans}
                className="w-full sm:w-auto sm:min-w-[340px] rounded-xl bg-[#18864B] hover:bg-[#136D3D] active:scale-[0.99] text-white font-extrabold uppercase tracking-wide text-sm sm:text-base px-7 py-4 shadow-[0_8px_22px_rgba(24,134,75,0.28)] transition-all cursor-pointer"
              >
                QUIERO ESTUDIAR CON LOS MAPAS
              </button>

              <a
                href="https://drive.google.com/drive/u/1/folders/1w_JN9ZnuwIQVgPBNZ4wJQfJ-UQs26yBt"
                target="_blank"
                rel="noopener"
                className="mt-3 w-full sm:w-auto sm:min-w-[340px] inline-flex items-center justify-center rounded-xl border border-[#0F2B46]/30 bg-white/80 hover:bg-white text-[#0F2B46] font-semibold text-sm px-6 py-3 transition-colors"
              >
                Ver muestra gratis (3 mapas)
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-[13px] font-medium text-[#0F2B46]">
                <span className="inline-flex items-center gap-1.5">
                  <Check
                    className="w-4 h-4 text-[#18864B] shrink-0 stroke-[2.75]"
                    aria-hidden="true"
                  />
                  <span>Pago único en soles</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check
                    className="w-4 h-4 text-[#18864B] shrink-0 stroke-[2.75]"
                    aria-hidden="true"
                  />
                  <span>Garantía de 7 días</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check
                    className="w-4 h-4 text-[#18864B] shrink-0 stroke-[2.75]"
                    aria-hidden="true"
                  />
                  <span>PDF para celular o imprimir</span>
                </span>
              </div>

              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#2B2B2B]/80">
                <Lock className="w-3.5 h-3.5 text-[#14707A] shrink-0" aria-hidden="true" />
                <span>Compra 100% segura · Garantía de 7 días</span>
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3 — BARRA DE CONFIANZA */}
        <section
          aria-label="Ventajas del material"
          className="w-full bg-[#0F2B46] text-white px-4 sm:px-6 py-7 sm:py-8"
        >
          <div className="max-w-3xl mx-auto grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-8 sm:gap-y-6">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <BookOpenCheck
                className="w-5 h-5 text-[#E8A33D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-[15px] font-semibold leading-snug text-white">
                Basado en la norma oficial 2026–2027
              </p>
            </div>
            <div className="flex items-start gap-2.5 sm:gap-3">
              <FileText
                className="w-5 h-5 text-[#E8A33D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-[15px] font-semibold leading-snug text-white">
                1 tema por mapa, página A4
              </p>
            </div>
            <div className="flex items-start gap-2.5 sm:gap-3">
              <AlertTriangle
                className="w-5 h-5 text-[#E8A33D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-[15px] font-semibold leading-snug text-white">
                &lsquo;Cuidado con la trampa&rsquo; en cada mapa
              </p>
            </div>
            <div className="flex items-start gap-2.5 sm:gap-3">
              <Smartphone
                className="w-5 h-5 text-[#E8A33D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-[15px] font-semibold leading-snug text-white">
                Lee en el celular o imprime
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 4 — LA PRUEBA QUE DECIDE */}
        <section className="w-full bg-white px-4 sm:px-6 py-14 sm:py-18">
          <div className="max-w-3xl mx-auto text-center">
            <SectionEyebrow>LA PRUEBA QUE DECIDE</SectionEyebrow>

            <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
              Si no alcanzas 140 puntos,{' '}
              <span className="text-[#9A6206]">quedas fuera</span>
            </h2>

            <p className="mt-3 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed text-[#2B2B2B]">
              La Etapa Nacional es eliminatoria: sin el puntaje mínimo no pasas a
              la etapa descentralizada.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5">
              {EXAM_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl bg-[#FBF6EC] px-4 py-6 sm:px-6 sm:py-7 shadow-[0_4px_16px_rgba(15,43,70,0.06)] border border-[#0F2B46]/8 flex flex-col items-center justify-center"
                >
                  <span className="font-display text-[22px] sm:text-3xl md:text-[34px] font-extrabold text-[#0F2B46] tracking-tight tabular-nums leading-none">
                    {stat.value}
                  </span>
                  <span className="mt-2.5 text-xs sm:text-sm font-medium text-[#2B2B2B]/85 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs text-[#2B2B2B]/65">
              Según la RVM N.° 195-2026-MINEDU.
            </p>
          </div>
        </section>

        {/* SECCIÓN 5 — ASÍ ES POR DENTRO */}
        <section
          id="asi-es-por-dentro"
          className="w-full bg-[#FBF6EC] pt-14 pb-14 sm:pt-18 sm:pb-18 scroll-mt-4"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <SectionEyebrow>ASÍ ES POR DENTRO</SectionEyebrow>
            <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
              Un tema. Lo esencial,{' '}
              <span className="text-[#9A6206]">bien explicado.</span>
            </h2>
          </div>

          <div className="mt-7 sm:mt-8">
            <MapCarousel />
          </div>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-9 sm:mt-11">
            <div className="rounded-2xl bg-[#0F2B46] px-5 py-7 sm:px-8 sm:py-9 text-center shadow-[0_12px_28px_rgba(15,43,70,0.16)]">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#E8A33D]">
                Y mucho más
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/90">
                Más de 150 mapas en 9 bloques. Algunos de los temas:
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                {MORE_TOPIC_CHIPS.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-white/12 border border-white/20 px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-white"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 6 — CITA */}
        <section className="w-full bg-[#0F2B46] px-4 sm:px-6 py-11 sm:py-14 text-center">
          <div className="max-w-2xl mx-auto">
            <blockquote className="text-xl sm:text-2xl md:text-[26px] font-medium italic leading-relaxed text-white">
              &ldquo;La educación es un derecho fundamental de la persona y de la
              sociedad.&rdquo;
            </blockquote>
            <p className="mt-4 text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#E8A33D]">
              CONSTITUCIÓN POLÍTICA DEL PERÚ
            </p>
          </div>
        </section>

        {/* SECCIÓN 7 — EL RECORRIDO */}
        <section className="w-full bg-white px-4 sm:px-6 py-14 sm:py-18">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <SectionEyebrow>EL RECORRIDO</SectionEyebrow>
              <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
                9 bloques. <span className="text-[#9A6206]">150 mapas.</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed text-[#2B2B2B]">
                Todo lo que evalúa la prueba, organizado por áreas. Abre un
                bloque para ver los mapas.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {CURRICULUM_BLOCKS.map((block, idx) => {
                const isOpen = openBlockIndex === idx;
                return (
                  <div key={block.number} className="w-full">
                    <button
                      type="button"
                      onClick={() => setOpenBlockIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full rounded-xl bg-[#E8A33D] hover:bg-[#D9922A] text-[#0F2B46] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center gap-3 text-left shadow-sm transition-colors cursor-pointer"
                    >
                      <span className="font-display text-sm sm:text-base font-extrabold tabular-nums w-7 shrink-0 opacity-85">
                        {block.number}
                      </span>
                      <span className="flex-1 font-display text-sm sm:text-base font-extrabold leading-snug">
                        {block.title}
                      </span>
                      <span className="text-xs sm:text-sm font-bold tabular-nums shrink-0 px-2 py-0.5 rounded-md bg-[#0F2B46]/12">
                        {block.count}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="accordion-panel" data-open={isOpen}>
                      <div className="accordion-inner">
                        <div className="mt-1.5 rounded-xl bg-[#FBF6EC] border border-[#0F2B46]/10 px-4 py-4 sm:px-6 sm:py-5">
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                            {block.topics.map((topic) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2 text-[13px] sm:text-sm leading-snug text-[#2B2B2B]"
                              >
                                <span
                                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#14707A] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 8 — ¿TE RECONOCES? */}
        <section className="w-full bg-[#FBF6EC] px-4 sm:px-6 py-14 sm:py-18">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <SectionEyebrow>¿ES PARA TI?</SectionEyebrow>
              <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
                ¿Te reconoces en estas{' '}
                <span className="text-[#9A6206]">situaciones?</span>
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed text-[#2B2B2B]">
                Los mapas convierten el temario del concurso en un repaso claro
                y rápido.
              </p>
            </div>

            <div className="mt-8 space-y-3.5 max-w-2xl mx-auto">
              {RECOGNITION_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3.5 rounded-2xl bg-white px-5 py-4 sm:px-6 sm:py-5 shadow-[0_4px_14px_rgba(15,43,70,0.06)] border border-[#0F2B46]/6"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#18864B]/12 text-[#18864B]">
                    <Check className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
                  </span>
                  <p className="text-[15px] sm:text-base font-medium leading-snug text-[#2B2B2B]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 9 — BONOS */}
        <section className="w-full bg-white px-4 sm:px-6 py-14 sm:py-18">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <SectionEyebrow>¡Y HAY MÁS!</SectionEyebrow>
              <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
                En el Plan Completo también{' '}
                <span className="text-[#9A6206]">recibes</span>
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#2B2B2B]">
                6 bonos para organizar tu estudio y practicar para la prueba.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {BONUSES.map((bonus) => (
                <article
                  key={bonus.number}
                  className="flex flex-col rounded-2xl bg-white p-5 shadow-[0_6px_22px_rgba(15,43,70,0.08)] border border-[#0F2B46]/8"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-md bg-[#E8A33D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#0F2B46]">
                      BONO {bonus.number}
                    </span>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl bg-[#FBF6EC] aspect-[4/3]">
                    <SafeImage
                      src={bonus.image}
                      alt={bonus.title}
                      width={520}
                      height={520}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-2"
                      fallbackLabel={`Bono ${bonus.number}: ${bonus.title}`}
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#0F2B46]">
                    {bonus.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#2B2B2B]/85">
                    {bonus.description}
                  </p>

                  <ul className="mt-3.5 space-y-2 flex-1">
                    {bonus.checks.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-2 text-[13px] leading-snug text-[#2B2B2B]"
                      >
                        <Check
                          className="w-4 h-4 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                          aria-hidden="true"
                        />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-[#0F2B46]/8 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#C0392B] line-through tabular-nums">
                      {bonus.price}
                    </span>
                    <span className="rounded-md bg-[#18864B] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      GRATIS
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 10 — TESTIMONIOS */}
        <section className="w-full bg-[#FBF6EC] px-4 sm:px-6 py-14 sm:py-18">
          <div className="max-w-3xl mx-auto text-center">
            <SectionEyebrow>TESTIMONIOS</SectionEyebrow>
            <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
              Lo que dicen los <span className="text-[#9A6206]">docentes</span>
            </h2>

            <div className="mt-8 flex flex-col gap-5 max-w-lg mx-auto">
              {TESTIMONIAL_IMAGES.map((item) => (
                <div
                  key={item.url}
                  className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(15,43,70,0.09)] border border-[#0F2B46]/8"
                >
                  <SafeImage
                    src={item.url}
                    alt={item.alt}
                    width={520}
                    height={924}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain"
                    fallbackLabel={item.alt}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 11 — PLANES */}
        <section
          id="planes"
          className="w-full bg-white px-4 sm:px-6 py-14 sm:py-18 scroll-mt-4"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <SectionEyebrow>ELIGE TU ACCESO</SectionEyebrow>
              <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
                Empieza <span className="text-[#9A6206]">hoy</span>
              </h2>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Plan Básico */}
              <div className="rounded-2xl bg-white p-6 shadow-[0_6px_22px_rgba(15,43,70,0.07)] border border-[#0F2B46]/15 flex flex-col">
                <h3 className="text-center text-xl font-extrabold text-[#0F2B46]">
                  Plan Básico
                </h3>

                <div className="mt-4 overflow-hidden rounded-xl bg-[#FBF6EC] p-2">
                  <SafeImage
                    src={IMAGES.planBasico}
                    alt="Plan Básico: +150 mapas visuales en PDF"
                    width={520}
                    height={520}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-h-[220px] object-contain mx-auto"
                    fallbackLabel="Plan Básico"
                  />
                </div>

                <ul className="mt-5 space-y-3 text-sm sm:text-[15px]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>+150 mapas visuales en PDF</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>Para leer en el celular o imprimir</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-[#C0392B]">
                    <X
                      className="w-5 h-5 text-[#C0392B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span className="font-medium">
                      Sin los 6 bonos de estudio
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-[#C0392B]">
                    <X
                      className="w-5 h-5 text-[#C0392B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span className="font-medium">
                      Sin actualizaciones del material
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>Garantía de 7 días</span>
                  </li>
                </ul>

                <div className="mt-6 text-center">
                  <p className="text-4xl font-extrabold text-[#0F2B46] tabular-nums">
                    S/ 19
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#2B2B2B]/65">
                    PAGO ÚNICO
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setUpgradeOpen(true)}
                  className="mt-5 w-full rounded-xl border-2 border-[#0F2B46] bg-white hover:bg-[#0F2B46] text-[#0F2B46] hover:text-white font-extrabold uppercase tracking-wide text-sm sm:text-[15px] px-5 py-3.5 transition-colors cursor-pointer"
                >
                  QUIERO EL BÁSICO
                </button>

                <p className="mt-2.5 text-center text-xs text-[#2B2B2B]/75">
                  Paga con Yape, tarjeta, PayPal o en efectivo en un agente
                </p>

                <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#2B2B2B]/70">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Pago 100% seguro</span>
                </p>
              </div>

              {/* Plan Completo */}
              <div className="relative rounded-2xl bg-white p-6 shadow-[0_14px_34px_rgba(15,43,70,0.14)] border-2 border-[#0F2B46] flex flex-col">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0F2B46] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E8A33D] shadow-sm">
                  EL MÁS ELEGIDO
                </div>

                <h3 className="mt-1 text-center text-xl sm:text-2xl font-extrabold text-[#0F2B46]">
                  Plan Completo
                </h3>

                <div className="mt-4 overflow-hidden rounded-xl bg-[#FBF6EC] p-2">
                  <SafeImage
                    src={IMAGES.planCompleto}
                    alt="Plan Completo: +150 mapas visuales y 6 bonos de estudio"
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-h-[240px] object-contain mx-auto"
                    fallbackLabel="Plan Completo"
                  />
                </div>

                <ul className="mt-5 space-y-2.5 text-sm sm:text-[15px]">
                  <li className="flex items-start gap-2.5 font-semibold text-[#0F2B46]">
                    <Check
                      className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>+150 mapas visuales en PDF</span>
                  </li>
                  {BONUSES.map((bonus) => (
                    <li
                      key={bonus.number}
                      className="flex items-start justify-between gap-2"
                    >
                      <span className="flex items-start gap-2.5">
                        <Check
                          className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                          aria-hidden="true"
                        />
                        <span>{bonus.title}</span>
                      </span>
                      <span className="shrink-0 text-xs sm:text-[13px] font-bold text-[#C0392B] line-through tabular-nums pt-0.5">
                        {bonus.price}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between gap-2 rounded-lg bg-[#FEF3C7] border border-[#E8A33D]/75 px-3 py-2 font-extrabold text-[#0F2B46]">
                    <span className="flex items-center gap-2.5">
                      <Check
                        className="w-5 h-5 text-[#18864B] shrink-0 stroke-[3]"
                        aria-hidden="true"
                      />
                      <span>Actualizaciones del material</span>
                    </span>
                    <span className="shrink-0 rounded-md bg-[#E8A33D] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0F2B46]">
                      INCLUIDO
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 font-semibold text-[#0F2B46]">
                    <Check
                      className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>Acceso inmediato y para siempre</span>
                  </li>
                  <li className="flex items-start gap-2.5 font-semibold text-[#0F2B46]">
                    <Check
                      className="w-5 h-5 text-[#18864B] shrink-0 mt-0.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>Garantía de 7 días</span>
                  </li>
                </ul>

                <div className="mt-6 text-center">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-[#2B2B2B]/80">
                    DE{' '}
                    <span className="text-[#C0392B] line-through tabular-nums">
                      S/ 173
                    </span>{' '}
                    POR SOLO
                  </p>
                  <p className="mt-1 text-5xl font-extrabold text-[#0F2B46] tabular-nums leading-none">
                    S/ 29
                  </p>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#2B2B2B]/65">
                    PAGO ÚNICO
                  </p>
                </div>

                <a
                  href={completoHref}
                  target="_blank"
                  rel="noopener"
                  data-checkout="true"
                  className="mt-5 flex w-full items-center justify-center rounded-xl bg-[#18864B] hover:bg-[#136D3D] active:scale-[0.99] text-white font-extrabold uppercase tracking-wide text-sm sm:text-base px-5 py-4 shadow-[0_8px_22px_rgba(24,134,75,0.32)] transition-all"
                >
                  QUIERO EL COMPLETO
                </a>

                <p className="mt-2.5 text-center text-xs text-[#2B2B2B]/75">
                  Paga con Yape, tarjeta, PayPal o en efectivo en un agente
                </p>

                <div className="mt-4 rounded-xl bg-[#FEF3C7] border border-[#E8A33D]/50 px-4 py-3 text-center">
                  <p className="text-xs sm:text-[13px] font-semibold text-[#0F2B46]">
                    La mayoría elige el Plan Completo por los 6 bonos.
                  </p>
                </div>
              </div>
            </div>

            {/* Guía compacta de pago en efectivo (PagoEfectivo) */}
            <div className="mt-9 rounded-2xl bg-[#FBF6EC] border border-[#E8A33D]/45 px-5 py-7 sm:px-8 sm:py-8 shadow-[0_4px_16px_rgba(15,43,70,0.05)]">
              <h3 className="text-center text-xl sm:text-2xl font-extrabold leading-snug text-[#0F2B46]">
                ¿No tienes Yape? Paga en efectivo en un agente
              </h3>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                <div className="rounded-xl bg-white p-4 border border-[#0F2B46]/8 shadow-[0_2px_10px_rgba(15,43,70,0.04)] flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8A33D] text-xs font-extrabold text-[#0F2B46] shrink-0">
                      1
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#9A6206]">
                      Paso 1
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2B2B2B]">
                    Toca en el botón de compra y elige PagoEfectivo en el
                    checkout seguro de Hotmart.
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 border border-[#0F2B46]/8 shadow-[0_2px_10px_rgba(15,43,70,0.04)] flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8A33D] text-xs font-extrabold text-[#0F2B46] shrink-0">
                      2
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#9A6206]">
                      Paso 2
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2B2B2B]">
                    El sistema te genera un código de pago. Guárdalo o tómale
                    una captura.
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 border border-[#0F2B46]/8 shadow-[0_2px_10px_rgba(15,43,70,0.04)] flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8A33D] text-xs font-extrabold text-[#0F2B46] shrink-0">
                      3
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#9A6206]">
                      Paso 3
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2B2B2B]">
                    Paga en efectivo en cualquier agente autorizado (BCP,
                    Interbank, BBVA, Kasnet o Western Union) y tu acceso llega
                    automáticamente a tu correo.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0F2B46]/10 text-center">
                <p className="text-xs sm:text-[13px] font-bold text-[#0F2B46]">
                  Formas de pago aceptadas:
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                  <span className="rounded-lg bg-white border border-[#0F2B46]/15 px-3 py-1.5 text-xs font-bold text-[#0F2B46] shadow-[0_1px_4px_rgba(15,43,70,0.04)]">
                    Yape
                  </span>
                  <span className="rounded-lg bg-white border border-[#E8A33D]/70 px-3 py-1.5 text-xs font-bold text-[#0F2B46] shadow-[0_1px_4px_rgba(15,43,70,0.04)]">
                    PagoEfectivo (agente)
                  </span>
                  <span className="rounded-lg bg-white border border-[#0F2B46]/15 px-3 py-1.5 text-xs font-bold text-[#0F2B46] shadow-[0_1px_4px_rgba(15,43,70,0.04)]">
                    Tarjeta de crédito/débito
                  </span>
                  <span className="rounded-lg bg-white border border-[#0F2B46]/15 px-3 py-1.5 text-xs font-bold text-[#0F2B46] shadow-[0_1px_4px_rgba(15,43,70,0.04)]">
                    PayPal
                  </span>
                </div>

                <p className="mt-3 text-xs font-medium text-[#2B2B2B]/75">
                  Acceso inmediato tras confirmar el pago.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 12 — GARANTÍA */}
        <section className="w-full bg-[#FBF6EC] px-4 sm:px-6 py-14 sm:py-16 text-center">
          <div className="max-w-xl mx-auto">
            <SafeImage
              src={IMAGES.guarantee}
              alt="Sello de garantía de 7 días"
              width={520}
              height={520}
              loading="lazy"
              decoding="async"
              className="w-36 sm:w-44 h-auto mx-auto object-contain"
              fallbackLabel="Garantía de 7 días"
            />
            <h2 className="mt-5 text-[28px] sm:text-3xl font-extrabold text-[#0F2B46]">
              Garantía de <span className="text-[#9A6206]">7 días</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#2B2B2B]">
              Si sientes que no es para ti, pides el reembolso dentro de los 7
              días y te devolvemos el 100%.
            </p>
          </div>
        </section>

        {/* SECCIÓN 13 — FAQ */}
        <section className="w-full bg-white px-4 sm:px-6 py-14 sm:py-18">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <SectionEyebrow>PREGUNTAS FRECUENTES</SectionEyebrow>
              <h2 className="mt-2.5 text-[28px] sm:text-4xl font-extrabold leading-tight text-[#0F2B46]">
                Tus <span className="text-[#9A6206]">dudas</span>
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-xl border border-[#0F2B46]/12 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FBF6EC]/60 transition-colors cursor-pointer"
                    >
                      <span className="font-display text-sm sm:text-base font-bold text-[#0F2B46] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#14707A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="accordion-panel" data-open={isOpen}>
                      <div className="accordion-inner">
                        <div className="px-5 pb-4 pt-0.5 text-sm sm:text-[15px] leading-relaxed text-[#2B2B2B]/90">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 14 — CTA FINAL */}
        <section className="w-full bg-[#0F2B46] px-4 sm:px-6 py-14 sm:py-18 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-[28px] sm:text-4xl font-extrabold leading-tight text-white">
              Deja de estudiar temas sueltos
            </h2>
            <p className="mt-3 text-[15px] sm:text-lg leading-relaxed text-white/90">
              Un tema por mapa, con lo esencial, cómo lo preguntan y la clave del
              examen.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={scrollToPlans}
                className="w-full sm:w-auto sm:min-w-[340px] rounded-xl bg-[#18864B] hover:bg-[#136D3D] active:scale-[0.99] text-white font-extrabold uppercase tracking-wide text-sm sm:text-base px-7 py-4 shadow-[0_8px_22px_rgba(24,134,75,0.35)] transition-all cursor-pointer"
              >
                QUIERO ESTUDIAR CON LOS MAPAS
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* SECCIÓN 15 — RODAPÉ */}
      <footer className="w-full bg-[#091B2E] px-4 sm:px-6 py-9 text-center text-white/75">
        <div className="max-w-3xl mx-auto space-y-4">
          <p className="text-xs leading-relaxed">
            Este sitio no está afiliado a Facebook ni a Meta. Material de estudio
            independiente, sin afiliación con el MINEDU ni organismos de
            evaluación. Producto digital en PDF; las imágenes ilustran formas de
            uso, no se envían productos físicos.
          </p>

          <div className="flex items-center justify-center gap-3 text-xs font-medium text-white/85">
            <button
              type="button"
              onClick={() => setLegalTab('terminos')}
              className="hover:text-[#E8A33D] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Términos
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLegalTab('privacidad')}
              className="hover:text-[#E8A33D] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Privacidad
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLegalTab('contacto')}
              className="hover:text-[#E8A33D] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Contacto
            </button>
          </div>

          <p className="text-xs text-white/60">© 2026 Guías Digitales</p>
        </div>
      </footer>

      {/* POPUP DE UPGRADE */}
      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />

      {/* MODAL LEGAL (Términos / Privacidad / Contacto) */}
      <LegalModal tab={legalTab} onClose={() => setLegalTab(null)} />
    </div>
  );
}
