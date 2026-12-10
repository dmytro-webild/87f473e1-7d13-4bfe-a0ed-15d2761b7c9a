import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import ContourLines from "@/components/kit/ContourLines";
import HoverProjectList, { type HoverProjectListItem } from "@/components/showcase/HoverProjectList";
import ParticleBento from "@/components/showcase/ParticleBento";

const SECTOR_TESTING_ITEMS = [
  {
    title: "Agriculture testing",
    description: "Soil fertility, NPK ratios, micronutrients, plant tissue, and pesticide residue assays for optimal crop yields.",
    tags: ["Soil & NPK", "Crop Metals", "Pesticide Screen", "KEBS Ready"],
    shape: "leaf" as const,
  },
  {
    title: "Water quality testing",
    description: "Comprehensive purity, COD/BOD effluent analysis, heavy metals, and microbiological safety for drinking & industrial water.",
    tags: ["Potable Water", "Effluent & COD", "Heavy Metals", "Bacteriology"],
    shape: "droplet" as const,
  },
  {
    title: "Oil & lubricant testing",
    description: "Flash point, viscosity, dielectric breakdown, TAN/TBN, and wear metal screening for industrial & transformer oils.",
    tags: ["Viscosity & Flash", "TAN / TBN Assay", "Dielectric Test", "Wear Metals"],
    shape: "oil" as const,
  },
];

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
  items?: HoverProjectListItem[];
  columns?: string[];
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

const DEFAULT_ITEMS: HoverProjectListItem[] = [
  {
    title: "Weighing and moisture",
    meta: ["Wet Chemistry", "Mass & Moisture Assay", "KEBS Ready"],
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-world-science-day-chemistry-arrangement_23-2149132697.jpg?_wi=3",
    imageAlt: "Weighing and moisture laboratory equipment",
    href: "#gallery",
  },
  {
    title: "pH and conductivity",
    meta: ["Purity & Quality", "Electrochemistry", "Fast Turnaround"],
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-world-science-day-arrangement_23-2149132652.jpg?_wi=1",
    imageAlt: "pH and conductivity testing",
    href: "#gallery",
  },
  {
    title: "Titration",
    meta: ["Volumetric Assay", "Concentration Analysis", "High Precision"],
    imageSrc: "https://img.b2bpic.net/free-photo/blue-liquid-laboratory-glassware-arrangement_23-2149481690.jpg?_wi=1",
    imageAlt: "Titration analysis",
    href: "#gallery",
  },
  {
    title: "Acid digestion",
    meta: ["Sample Preparation", "Element Extraction", "Trace Analysis"],
    imageSrc: "https://img.b2bpic.net/free-photo/view-laboratory-test-tube-samples_23-2151053781.jpg?_wi=1",
    imageAlt: "Acid digestion process",
    href: "#gallery",
  },
  {
    title: "Heavy metals by ICP-OES",
    meta: ["Spectrometry Screening", "Sub-PPM Precision", "Toxic Metals"],
    imageSrc: "https://img.b2bpic.net/free-photo/table-with-solutions-microscope-white_140725-94164.jpg?_wi=1",
    imageAlt: "Heavy metals screening by ICP-OES",
    href: "#gallery",
  },
  {
    title: "Stability at 40 C and 75% RH",
    meta: ["Shelf-Life Testing", "Chamber Controlled", "Regulatory Reports"],
    imageSrc: "https://img.b2bpic.net/free-photo/world-science-day-arrangement-with-microscope-copy-space_23-2149112682.jpg?_wi=1",
    imageAlt: "Stability testing at 40 C and 75% RH",
    href: "#gallery",
  },
];

const DEFAULT_COLUMNS = ["Laboratory Service", "Category", "Methodology", "Compliance Target"];

export default function ProductCarAeroScroll({
  title = "WCS-26",
  titleAccent = "THE SAMPLE",
  description = "Every product has a question. Is it safe? Does it match its label? Will it last on the shelf? We find the answer in the lab.",
  primaryButton = { text: "How we test", href: "#gallery" },
  introLabel = "In the lab",
  introTitle,
  introTitleAccent,
  introDescription = "Every batch, formulation, and raw material undergoes rigorous analytical testing in our Nairobi facility to guarantee chemical purity and regulatory safety.",
  stats = [
    { value: 6, suffix: "", label: "Services" },
    { value: 6, suffix: "", label: "Sectors" },
    { value: 100, suffix: "%", label: "Quality focus" },
  ],
  aeroLabel = "Analytical process",
  steps = [
    { title: "Sample intake", description: "Logged under strict chain of custody and prepared for targeted analytical methods." },
    { title: "In-lab testing", description: "High-precision wet chemistry, ICP-OES, and titrations measure purity and compounds." },
    { title: "Certificate of analysis", description: "Comprehensive reporting prepared for compliance and KEBS certification readiness." },
  ],
  items = DEFAULT_ITEMS,
  columns = DEFAULT_COLUMNS,
  className = "",
}: ProductCarAeroScrollProps) {
  const displayTitle = introTitle || title;
  const displayAccent = introTitleAccent || titleAccent;

  return (
    <section aria-label={`${displayTitle} ${displayAccent ?? ""}`} className={`relative py-[var(--section-space)] bg-background text-foreground overflow-hidden ${className}`}>
      <ContourLines />
      <div className="relative z-[1] mx-auto w-full max-w-[var(--max-w)] px-[var(--gutter)] flex flex-col gap-12 lg:gap-16">

        {/* Section Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-10">
          <div className="max-w-2xl">
            {introLabel && (
              <Reveal>
                <div className="flex items-center gap-2.5 mb-3">
                  <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  <p className="text-[length:var(--text-small)] font-bold uppercase tracking-[0.08em] text-accent">{introLabel}</p>
                </div>
              </Reveal>
            )}
            <Reveal>
              <h2 className="text-[clamp(2.5rem,5.4vw,5.75rem)] font-light leading-[0.94] tracking-[-0.04em] [font-stretch:var(--heading-stretch)] uppercase">
                {displayTitle} {displayAccent && <strong className="font-light text-accent">{displayAccent}</strong>}
              </h2>
            </Reveal>
            {(introDescription || description) && (
              <Reveal>
                <p className="mt-4 max-w-xl text-[length:var(--text-body)] leading-[1.65] text-foreground/60">
                  {introDescription || description}
                </p>
              </Reveal>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {stats && stats.length > 0 && (
              <div className="flex gap-6 border-l border-border pl-6">
                {stats.map((stat, i) => (
                  <Reveal key={i}>
                    <div className="flex flex-col">
                      <div className="flex items-baseline font-[family-name:var(--font-heading)] text-2xl lg:text-3xl font-light tabular-nums tracking-tight">
                        {stat.value}{stat.suffix}
                      </div>
                      <p className="text-[length:var(--text-small)] text-foreground/60 uppercase font-mono">{stat.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
            {primaryButton && (
              <Reveal>
                <a href={primaryButton.href} className="btn-secondary">
                  <p className="btn-label">{primaryButton.text}</p>
                  <div aria-hidden="true" className="btn-dot" />
                </a>
              </Reveal>
            )}
          </div>
        </div>

        {/* Image Preview List centerpiece */}
        <Reveal>
          <HoverProjectList
            items={items}
            columns={columns}
            cursorLabel="View Test"
            ariaLabel="Laboratory Testing Services"
          />
        </Reveal>

        {/* Specialized Sector Service Grid */}
        <div className="pt-8 border-t border-border flex flex-col gap-6">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-1">
              <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              <p className="text-[length:var(--text-small)] font-bold uppercase tracking-[0.08em] text-accent">SPECIALIZED SECTORS</p>
            </div>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight uppercase font-[family-name:var(--font-heading)]">
              Agriculture, Water & Oil <strong className="font-light text-accent">Testing</strong>
            </h3>
          </Reveal>
          <Reveal>
            <ParticleBento
              items={SECTOR_TESTING_ITEMS}
              className="px-0 py-4 md:px-0 md:py-6 bg-transparent"
              ariaLabel="Agriculture, Water and Oil Testing Services"
            />
          </Reveal>
        </div>

        {/* Analytical Process Steps */}
        {steps && steps.length > 0 && (
          <div className="flex flex-col gap-6 pt-8 border-t border-border">
            {aeroLabel && (
              <Reveal>
                <div className="flex items-center gap-2.5">
                  <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  <p className="text-[length:var(--text-small)] font-bold uppercase tracking-[0.08em] text-accent">{aeroLabel}</p>
                </div>
              </Reveal>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((step, i) => (
                <Reveal key={i}>
                  <div className="kit-card p-6 flex flex-col gap-3 h-full">
                    <span className="text-[length:var(--text-small)] font-mono font-bold text-accent">0{i + 1} / PROCESS</span>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-foreground">{step.title}</h3>
                    <p className="text-[length:var(--text-body)] text-foreground/60 leading-relaxed">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
