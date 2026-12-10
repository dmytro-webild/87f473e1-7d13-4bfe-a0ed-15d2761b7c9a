import { Fragment, useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import ContourLines from "@/components/kit/ContourLines";
import Media from "@/components/kit/Media";
import { SIGNATURE_PATH } from "@/components/kit/racingPaths";

type Item = { title?: string; imageSrc: string; imageAlt?: string };
type Button = { text: string; href: string };

type GalleryScatterRunProps = {
  items?: Item[];
  quote?: string[];
  quoteAccents?: string[];
  signaturePath?: string;
  label?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
  primaryButton?: Button;
  className?: string;
};

const SLOTS = [
  { x: 6, y: 12, w: 16, speed: 0.03, duo: false },
  { x: 17, y: 58, w: 15, speed: -0.02, duo: true },
  { x: 41, y: 38, w: 34, speed: 0.02, duo: false },
  { x: 82, y: 9, w: 16, speed: -0.03, duo: true },
  { x: 104, y: 44, w: 30, speed: 0.02, duo: false },
  { x: 142, y: 14, w: 19, speed: -0.02, duo: true },
];
const CYCLE = 136;
const SPRING = { type: "spring" as const, stiffness: 90, damping: 26, delay: 0.08 };

const Drift = ({ x, speed, left, top, width, className = "", reveal = {}, children }: { x: MotionValue<number>; speed: number; left: number; top: number; width?: number; className?: string; reveal?: Record<string, unknown>; children: React.ReactNode }) => {
  const shift = useTransform(x, (v) => v * speed);
  return (
    <motion.div
      {...reveal}
      style={{ x: shift, top: `${top}vh`, width: width ? `calc(${width}vw * var(--grow))` : undefined, left: `calc(${left}vw * var(--spread))` }}
      className={`absolute will-change-transform [--grow:2.4] [--spread:2.3] lg:[--grow:1] lg:[--spread:1] ${className}`}
    >
      {children}
    </motion.div>
  );
};

const clip = {
  hidden: { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
  shown: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
};

export default function GalleryScatterRun({
  items = [
    { title: "Weighing and moisture", imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp", imageAlt: "analytical balance laboratory scale sample weighing" },
    { title: "pH and conductivity", imageSrc: "https://img.b2bpic.net/free-photo/lab-doctor-performing-medical-exam-urine_23-2149371988.jpg", imageAlt: "Lab doctor performing medical exam of urine" },
    { title: "Titration", imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-chemist-white-suit-front-table-working-with-colorful-solutions_140725-19334.jpg", imageAlt: "Front view of young female chemist in white suit in front of table working with colorful solutions" },
    { title: "Acid digestion", imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/race-car-front-1600.webp", imageAlt: "fume hood acid digestion of chemical samples" },
    { title: "Heavy metals by ICP-OES", imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/race-car-rear-1600.webp", imageAlt: "ICP OES spectrometer instrument in chemical laboratory" },
    { title: "Stability at 40 C and 75% RH", imageSrc: "https://img.b2bpic.net/free-photo/closeup-specialist-researcher-putting-solution-transparent-test-tubes-working-vaccine-development-microbiological-experiment-microbiology-laboratory-with-medical-equipment_482257-29923.jpg", imageAlt: "Closeup of specialist researcher putting solution in transparent test tubes working at vaccine development during microb" },
  ],
  quote = ["Test it. Trust it.", "Every sample, every batch,", "a clear answer."],
  quoteAccents = ["Trust", "sample", "answer"],
  signaturePath = SIGNATURE_PATH,
  label = "THE BENCH",
  title = "More from",
  titleAccent = "Wasi",
  description = "Our applied research focuses on practical chemistry innovations: nitrogen fertiliser from blood, heavy metals screening in turmeric, EDTA chelates formulation, and adjuvants for flower farms in Naivasha.",
  primaryButton = { text: "Our research", href: "#social" },
  className = "",
}: GalleryScatterRunProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -travel.current * p);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const measure = () => {
      const right = Math.max(strip.offsetWidth, ...[...strip.children].map((c) => (c as HTMLElement).offsetLeft + (c as HTMLElement).offsetWidth + innerWidth * 0.06));
      travel.current = Math.max(0, right - innerWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      removeEventListener("resize", measure);
    };
  }, []);
  const placed = items.map((item, i) => {
    const slot = SLOTS[i % SLOTS.length];
    return { item, ...slot, x: slot.x + Math.floor(i / SLOTS.length) * CYCLE };
  });
  const lastX = placed.length ? Math.max(...placed.map((p) => p.x + p.w)) : 60;
  const endX = Math.max(168, lastX + 7);
  const accents = new Set(quoteAccents.map((w) => w.toLowerCase()));
  const reveal = reduce ? {} : { initial: "hidden", whileInView: "shown", viewport: { once: true, margin: "0px -6% 0px 0px" } };

  return (
    <section ref={sectionRef} aria-label={label || title} style={{ height: `calc(100svh + (${endX + 50}vw * var(--strip) - 100vw) * 1.5)` }} className={`relative bg-background text-foreground [--strip:1.9266] lg:[--strip:1] ${className}`}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <ContourLines />
        <motion.div ref={stripRef} style={{ x, width: `calc(${endX + 50}vw * var(--strip))` }} className="absolute left-0 top-0 h-full will-change-transform">
          {placed.map((p, i) => (
            <Drift key={i} x={x} speed={p.speed} left={p.x} top={p.y} width={p.w}>
              <motion.figure {...reveal} className="m-0">
                {p.item.title && (
                  <figcaption className="mb-[0.7rem] flex flex-col gap-[0.6rem] text-[length:var(--text-label)] font-bold uppercase tracking-[0.08em]">
                    <div aria-hidden="true" className="h-[3px] w-[34px] bg-accent" />
                    <p>{p.item.title}</p>
                  </figcaption>
                )}
                <motion.div variants={clip} transition={SPRING} className="overflow-hidden">
                  <Media
                    src={p.item.imageSrc}
                    alt={p.item.imageAlt ?? p.item.title ?? ""}
                    loading="lazy"
                    decoding="async"
                    sizes="40vw"
                    className={`block h-auto w-full rounded-[var(--radius-image)] transition-[filter] duration-500 hover:[filter:none] ${p.duo ? "[filter:grayscale(1)_sepia(0.25)_brightness(0.75)_contrast(1.05)]" : ""}`}
                  />
                </motion.div>
              </motion.figure>
            </Drift>
          ))}

          {quote.length > 0 && (
            <Drift x={x} speed={0.01} left={41} top={10} reveal={reveal}>
              <motion.div variants={clip} transition={SPRING} className="w-max">
                {quote.map((line, l) => {
                  const words = line.split(" ");
                  return (
                    <p key={l} className="whitespace-nowrap font-[family-name:var(--font-serif)] text-[length:var(--text-h3)] leading-[1.05] text-foreground/60">
                      {words.map((word, i) => {
                        const accent = accents.has(word.replace(/[^\p{L}\p{N}'-]/gu, "").toLowerCase());
                        const text = i < words.length - 1 ? `${word} ` : word;
                        return accent ? (
                          <strong key={i} className="font-normal text-foreground">
                            {text}
                          </strong>
                        ) : (
                          <Fragment key={i}>{text}</Fragment>
                        );
                      })}
                    </p>
                  );
                })}
                {signaturePath && (
                  <svg viewBox="0 0 600 400" aria-hidden="true" className="mt-4 w-[120px] overflow-visible">
                    <motion.path
                      d={signaturePath}
                      initial={reduce ? false : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, margin: "0px -20% 0px 0px" }}
                      transition={{ type: "spring", stiffness: 40, damping: 26, delay: 0.3 }}
                      className="fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:16]"
                    />
                  </svg>
                )}
              </motion.div>
            </Drift>
          )}

          <Drift x={x} speed={0} left={endX} top={58} reveal={reveal}>
            <motion.div variants={clip} transition={SPRING}>
              {label && <p className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.1em] text-accent">{label}</p>}
              <h2 className="mt-[0.6rem] text-[clamp(2.5rem,5vw,5.375rem)] leading-[0.9]">
                <div className="inline">{title}</div> {titleAccent && <strong className="font-[family-name:var(--font-serif)] font-normal text-accent">{titleAccent}</strong>}
              </h2>
              {description && (
                <p className="mt-3 max-w-[24rem] text-[length:var(--text-small)] leading-[1.6] text-foreground/70">
                  {description}
                </p>
              )}
              {primaryButton && (
                <a href={primaryButton.href} className="btn-secondary mt-[1.4rem] !h-[46px] !gap-[14px] !pl-[22px]">
                  <p className="btn-label">{primaryButton.text}</p>
                  <div aria-hidden="true" className="btn-dot !size-[34px]" />
                </a>
              )}
            </motion.div>
          </Drift>
        </motion.div>
      </div>
    </section>
  );
}
