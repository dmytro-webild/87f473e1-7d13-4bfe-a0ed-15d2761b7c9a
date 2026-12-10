import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import ContourLines from "@/components/kit/ContourLines";
import ParticleBento, { type ParticleBentoItem } from "@/components/showcase/ParticleBento";

type Button = { text: string; href: string };
type Stat = { value: number; decimals?: number; suffix?: string; label: string };
type Step = { title: string; description: string };

type ProductCarAeroScrollProps = {
  title?: string;
  titleAccent?: string;
  description?: string;
  primaryButton?: Button;
  backWord?: string;
  introLabel?: string;
  introTitle?: string;
  introTitleAccent?: string;
  introDescription?: string;
  statsLabel?: string;
  stats?: Stat[];
  aeroLabel?: string;
  aeroTitle?: string;
  aeroTitleAccent?: string;
  steps?: Step[];
  legendLabel?: string;
  speedLabel?: string;
  downforceLabel?: string;
  maxSpeed?: number;
  maxDownforce?: number;
  credit?: string;
  media?: "model" | "image";
  modelSrc?: string;
  productImageSrc?: string;
  productImageAlt?: string;
  className?: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;

const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Count = ({ stat }: { stat: Stat }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });

  useEffect(() => {
    if (!seen) return;
    const run = animate(0, 1, {
      type: "spring",
      stiffness: 40,
      damping: 26,
      delay: 0.2,
      restDelta: 0.0005,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = (v * stat.value).toFixed(stat.decimals ?? 0);
      },
    });
    return () => run.stop();
  }, [seen, stat.value, stat.decimals]);

  return <p ref={ref}>{(0).toFixed(stat.decimals ?? 0)}</p>;
};

const TESTING_SERVICES: ParticleBentoItem[] = [
  {
    title: "Agriculture Testing",
    description: "Soil & fertiliser analysis, EDTA chelates, and adjuvants formulated for regional flower farms.",
    tags: ["Soil & Fertiliser", "Crop Inputs"],
    shape: "agri",
  },
  {
    title: "Water Testing",
    description: "Comprehensive analytical testing for irrigation, drinking water, and industrial effluent to KEBS standards.",
    tags: ["Purity & pH", "Conductivity"],
    shape: "water",
  },
  {
    title: "Oil & Gas Testing",
    description: "Chemical purity, viscosity, and elemental composition testing for petroleum products and lubricants.",
    tags: ["Fuels & Oils", "Lubricants"],
    shape: "oil",
  },
  {
    title: "Weighing & Moisture",
    description: "Gravimetric moisture determination and precise mass analysis under calibrated laboratory conditions.",
    tags: ["Wet Chemistry", "Mass Analysis"],
    shape: "weighing",
  },
  {
    title: "pH & Conductivity",
    description: "High-precision electrochemical measurements for chemical formulation stability and ion balance.",
    tags: ["Electrochemical", "Formulation"],
    shape: "ph",
  },
  {
    title: "Heavy Metals by ICP-OES",
    description: "Trace elemental screening for heavy metal contamination in agricultural produce, spices, and raw materials.",
    tags: ["ICP-OES", "Trace Screening"],
    shape: "metals",
  },
];

export default function ProductCarAeroScroll({
  title = "WCS-26",
  titleAccent = "THE SAMPLE",
  description = "Every product has a question. Is it safe? Does it match its label? Will it last on the shelf? We find the answer in the lab.",
  primaryButton = { text: "How we test", href: "#aero" },
  backWord = "WCS",
  introLabel = "In the lab",
  introTitle = "Precision quality and",
  introTitleAccent = "compliance",
  introDescription = "Every batch, formulation, and raw material undergoes rigorous analytical testing in our Nairobi facility to guarantee chemical purity and regulatory safety.",
  statsLabel = "By the numbers",
  stats = [
    { value: 6, suffix: "", label: "Services" },
    { value: 6, suffix: "", label: "Sectors" },
    { value: 100, suffix: "%", label: "Quality focus" },
  ],
  aeroLabel = "Analytical process",
  aeroTitle = "Where the test",
  aeroTitleAccent = "hits",
  steps = [
    { title: "Sample intake", description: "Logged under strict chain of custody and prepared for targeted analytical methods." },
    { title: "In-lab testing", description: "High-precision wet chemistry, ICP-OES, and titrations measure purity and compounds." },
    { title: "Certificate of analysis", description: "Comprehensive reporting prepared for compliance and KEBS certification readiness." },
  ],
  className = "",
}: ProductCarAeroScrollProps) {
  return (
    <section aria-label={title} className={`relative bg-background text-foreground py-[var(--section-space)] ${className}`}>
      {/* Background contour lines & watermark */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-35">
        <ContourLines />
        {backWord && (
          <p className="absolute left-1/2 top-8 -translate-x-1/2 font-[family-name:var(--font-heading)] text-[clamp(10rem,25vw,30rem)] font-light leading-none tracking-tighter opacity-[0.04] select-none [font-stretch:125%]">
            {backWord}
          </p>
        )}
      </div>

      <div className="relative z-10 flex flex-col gap-16 md:gap-24">
        {/* Main Particle Bento Service Grid */}
        <ParticleBento
          label={introLabel}
          title={introTitle || title}
          titleAccent={introTitleAccent || titleAccent}
          description={introDescription || description}
          primaryButton={primaryButton}
          items={TESTING_SERVICES}
          className="py-0 px-0"
        />

        {/* Stats & Analytical Process Section */}
        <div id="aero" className="w-[var(--container)] mx-auto px-[var(--gutter)] flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Stats bar */}
            <div className="lg:col-span-5 flex flex-col gap-6 rounded-[var(--radius-card)] border border-border bg-glass p-6 md:p-8 backdrop-blur-sm">
              {statsLabel && (
                <div className="flex items-center gap-2.5">
                  <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  <p className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.04em] text-foreground/80">{statsLabel}</p>
                </div>
              )}
              <div className="grid grid-cols-3 gap-4 pt-2">
                {stats.map((stat, i) => (
                  <Reveal key={i} className="flex flex-col">
                    <div className="flex items-baseline font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.2vw,3rem)] !font-light leading-none tracking-[-0.045em] tabular-nums text-foreground [font-stretch:125%]">
                      <Count stat={stat} />
                      {stat.suffix && <span className="ml-1 text-sm font-semibold tracking-normal text-accent">{stat.suffix}</span>}
                    </div>
                    <p className="mt-2 text-[length:var(--text-small)] text-foreground/60">{stat.label}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Analytical process steps */}
            <div className="lg:col-span-7 flex flex-col gap-6 rounded-[var(--radius-card)] border border-border bg-glass p-6 md:p-8 backdrop-blur-sm">
              {aeroLabel && (
                <div className="flex items-center gap-2.5">
                  <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  <p className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.04em] text-foreground/80">{aeroLabel}</p>
                </div>
              )}
              {aeroTitle && (
                <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-light uppercase tracking-tight text-foreground">
                  {aeroTitle} {aeroTitleAccent && <span className="text-accent">{aeroTitleAccent}</span>}
                </h3>
              )}
              <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {steps.map((step, i) => (
                  <Reveal key={i} className="flex flex-col border-l-2 border-accent/40 pl-4 py-1">
                    <p className="text-xs font-mono font-semibold uppercase text-accent mb-1">0{i + 1}. {step.title}</p>
                    <p className="text-xs text-foreground/60 leading-relaxed">{step.description}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
