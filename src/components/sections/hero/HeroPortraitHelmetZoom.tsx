import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import DriverPortraitScene, { type DriverPortraitMaps } from "@/components/kit/DriverPortraitScene";
import Media from "@/components/kit/Media";
import { introSignal } from "@/components/kit/introSignal";
import ContourLines from "@/components/kit/ContourLines";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { SIGNATURE_PATH } from "@/components/kit/racingPaths";

type RaceCard = { label?: string; title?: string; number?: string; lines?: string[]; mapSrc?: string; mapAlt?: string };

type HeroPortraitHelmetZoomProps = {
  title?: string;
  maps?: DriverPortraitMaps;
  helmetSrc?: string;
  noiseSrc?: string;
  environmentSrc?: string;
  imageSrc?: string;
  imageAlt?: string;
  card?: RaceCard;
  rowTop?: string[];
  rowBottom?: string[];
  caption?: string;
  signaturePath?: string;
  className?: string;
};

const BUCKET = "https://storage.googleapis.com/webild/default/templates/racing-driver";

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const Row = ({ items, back, shift, className }: { items: string[]; back?: boolean; shift: MotionValue<number>; className: string }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const line = Array.from({ length: 6 }, () => items.join(" · ")).join(" · ") + " · ";

  useEffect(() => {
    const row = rowRef.current;
    const copy = copyRef.current;
    if (!row || !copy) return;
    const measure = () => row.style.setProperty("--run", `${Math.max(10, copy.offsetWidth / 44)}s`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div style={{ x: shift }} className="will-change-transform">
      <div ref={rowRef} className={`flex w-max whitespace-nowrap uppercase leading-[0.9] ${back ? "racing-row-back" : "racing-row-forward"} ${className}`}>
        {[0, 1, 2].map((i) => (
          <p key={i} ref={i === 0 ? copyRef : undefined} aria-hidden={i > 0 ? "true" : undefined} className="shrink-0 pr-[0.3em]">
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  );
};

export default function HeroPortraitHelmetZoom({
  title = "WASI CHEMISTRY",
  maps = undefined,
  helmetSrc = undefined,
  noiseSrc = `${BUCKET}/noise.webp`,
  environmentSrc = `${BUCKET}/studio-light.hdr`,
  imageSrc = "https://img.b2bpic.net/free-photo/chemical-reaction-with-dry-ice-red-liquid-laboratory-jar_1308-189136.jpg",
  imageAlt = "Dark dramatic photo of laboratory glassware holding red liquid solution",
  card = { label: "NOW TESTING", title: "SAMPLE INTAKE OPEN", number: "WCS", lines: ["NAIROBI LAB", "KENYA"], mapSrc: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120'%3E%3Cpath d='M 38 4 H 62 V 46 A 34 34 0 1 1 38 46 Z' fill='black'/%3E%3C/svg%3E", mapAlt: "Conical flask silhouette" },
  rowTop = ["Test it. Trust it."],
  rowBottom = ["Nairobi Chemistry Lab", "Quality & Compliance"],
  caption = "Wasi Chemistry Solutions",
  signaturePath = SIGNATURE_PATH,
  className = "",
}: HeroPortraitHelmetZoomProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const narrow = useRef(false);
  const [failed, setFailed] = useState(!maps);
  const [entered, setEntered] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const { scrollY } = useScroll();
  const k = useTransform(scrollYProgress, (z) => smooth(0, 0.42, z));
  const scale = useTransform(k, (v) => 1 - v * (narrow.current ? 0.38 : 0.56));
  const radius = useTransform(() => `${(k.get() * 18) / scale.get()}px`);
  const shade = useTransform(k, (v) => v * 0.8);
  const cardFilter = useTransform(scrollYProgress, (z) => (z > 0.01 ? `grayscale(${smooth(0.08, 0.42, z)}) brightness(${1 - 0.18 * smooth(0, 0.42, z)})` : "none"));
  const back = useTransform(scrollYProgress, (z) => smooth(0.04, 0.3, z));
  const captionOpacity = useTransform(scrollYProgress, (z) => smooth(0.06, 0.18, z));
  const ink = useTransform(scrollYProgress, (z) => smooth(0, 1, z));
  const inkOpacity = useTransform(ink, (v) => (v > 0.001 ? 1 : 0));
  const shiftTop = useTransform(scrollY, (v) => -v * 0.18);
  const shiftBottom = useTransform(scrollY, (v) => v * 0.18);

  useLayoutEffect(() => {
    const measure = () => (narrow.current = innerWidth < 880);
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (!introSignal.isClaimed()) {
      setEntered(true);
      return;
    }
    return introSignal.onReveal(() => setEntered(true));
  }, []);

  return (
    <section ref={sectionRef} aria-label={title} data-scene data-intro-scene={failed ? undefined : ""} className={`relative h-[240svh] ${className}`}>
      <h1 className="sr-only">{title}</h1>
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div aria-hidden="true" style={{ opacity: back }} className="absolute inset-0 z-0 flex flex-col justify-center gap-[0.6vw] overflow-hidden">
          <ContourLines />
          {rowTop.length > 0 && <Row items={rowTop} shift={shiftTop} className="font-[family-name:var(--font-serif)] text-[15vw] text-accent lg:text-[9.6vw]" />}
          {rowBottom.length > 0 && <Row items={rowBottom} back shift={shiftBottom} className="font-[family-name:var(--font-heading)] text-[12vw] tracking-[-0.03em] text-[color-mix(in_srgb,var(--secondary)_96%,var(--background))] lg:text-[8.4vw]" />}
        </motion.div>

        <motion.div aria-hidden="true" style={{ scale, borderRadius: radius, opacity: shade }} className="absolute inset-0 z-[1] shadow-[0_2.5rem_7.5rem_black] will-change-transform" />
        <motion.div style={{ scale, borderRadius: radius }} className="absolute inset-0 z-[1] overflow-hidden bg-background text-foreground will-change-transform">
          {failed ? (
            <>
              <Media src={imageSrc} alt={imageAlt} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-black/30" />
            </>
          ) : (
            <DriverPortraitScene maps={maps!} helmetSrc={helmetSrc} noiseSrc={noiseSrc} environmentSrc={environmentSrc} zoom={scrollYProgress} onFailed={() => setFailed(true)} />
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[22%] bg-linear-to-b from-transparent via-background/45 to-background lg:hidden" />
          <div className="pointer-events-none absolute inset-x-0 -bottom-52 z-[1] h-[26rem] bg-linear-to-b from-transparent via-background via-60% to-background lg:hidden" />

          {card && (
            <motion.aside
              style={{ filter: cardFilter }}
              aria-label={card.label}
              initial={reduce ? false : { opacity: 0, y: "1.25rem" }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ type: "spring", stiffness: 90, damping: 26, delay: 0.9 }}
              className="absolute bottom-4 left-4 z-30 uppercase lg:bottom-6 lg:left-6"
            >
              {card.label && <p className="mb-[0.35rem] text-[0.6rem] font-bold tracking-[0.02em]">{card.label}</p>}
              <div className="flex w-28 flex-col items-center gap-[0.55rem] rounded-[0.4rem] border border-foreground/35 bg-background/40 px-[0.6rem] backdrop-blur-[6px] pb-[0.7rem] pt-[1.1rem] text-center">
                {card.mapSrc && <div role="img" aria-label={card.mapAlt ?? ""} style={{ mask: `url("${localMediaSrc(card.mapSrc)}") center / contain no-repeat`, WebkitMask: `url("${localMediaSrc(card.mapSrc)}") center / contain no-repeat` }} className="aspect-[312/199] w-[4.5rem] bg-current opacity-90" />}
                {card.title && <p className="text-[0.55rem] font-bold">{card.title}</p>}
                <div aria-hidden="true" className="h-px w-full bg-foreground/30" />
                {card.number && (
                  <p aria-hidden="true" className="-skew-x-[10deg] font-[family-name:var(--font-heading)] text-[1.6rem] font-black leading-none tracking-[-0.06em] text-accent [font-stretch:125%]">
                    {card.number}
                  </p>
                )}
                {card.lines?.map((line, i) => (
                  <p key={i} className={`text-[0.5rem] font-bold leading-[1.2] ${i > 0 ? "-mt-[0.55rem]" : ""}`}>
                    {line}
                  </p>
                ))}
              </div>
            </motion.aside>
          )}
          <motion.div aria-hidden="true" style={{ opacity: k }} className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] ring-1 ring-inset ring-foreground/15" />
        </motion.div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
          {caption && (
            <motion.p style={{ opacity: captionOpacity }} className="absolute inset-x-0 top-[13vh] text-center text-[length:var(--text-label)] font-bold uppercase tracking-[0.08em] text-foreground">
              {caption}
            </motion.p>
          )}
          {signaturePath && (
            <svg viewBox="0 0 600 400" className="absolute left-1/2 top-1/2 w-[86vw] -translate-x-1/2 -translate-y-1/2 overflow-visible lg:w-[min(52vw,47.5rem)]">
              <motion.path d={signaturePath} style={{ pathLength: ink, opacity: inkOpacity }} className="fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:11]" />
            </svg>
          )}
        </div>
      </div>
    </section>
  );
}
