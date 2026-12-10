import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import ContourLines from "@/components/kit/ContourLines";
import CarAeroStage,{ type CarFrame, type CarPose } from "@/components/kit/CarAeroStage";
import Media from "@/components/kit/Media";
import { readCssColor } from "@/components/kit/cssColor";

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

const BUCKET = "https://storage.googleapis.com/webild/default/templates/racing-driver";
const EASE = [0.16, 1, 0.3, 1] as const;
const AERO: CarPose[] = [
  { pos: [4.5, 6.0, 8.2], tgt: [-0.6, 0.3, 0], fov: 32, aero: 1, wind: 0.5 },
  { pos: [1.6, 8.5, 5.8], tgt: [-0.6, 0.2, 0], fov: 32, aero: 1, wind: 0.8 },
  { pos: [-6.3, 4.4, 6.0], tgt: [-0.3, 0.4, 0], fov: 32, aero: 1, wind: 1 },
];
const POSES: Record<string, CarPose> = {
  hero: { pos: [7.6, 1.3, 6.2], tgt: [0, 1.55, 0], fov: 30 },
  heroOut: { pos: [8.4, 2.0, 3.9], tgt: [-0.4, 1.3, 0], fov: 30 },
  intro: { pos: [0.7, 0.9, 9.8], tgt: [-2.1, 0.5, 0], fov: 30 },
  stats: { pos: [8.2, 0.55, 1.6], tgt: [0, 0.5, 0], fov: 28 },
};

const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease: EASE }} className={className}>
      {children}
    </motion.div>
  );
};

const Title = ({ title, accent, className }: { title: string; accent?: string; className: string }) => (
  <h2 className={`font-light leading-[0.94] tracking-[-0.04em] [font-stretch:125%] ${className}`}>
    <div className="inline">{title}</div> {accent && <strong className="font-light text-accent">{accent}</strong>}
  </h2>
);

const Kicker = ({ text }: { text: string }) => (
  <div className="flex items-center gap-2.5">
    <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
    <p className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.04em]">{text}</p>
  </div>
);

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

const CheckerDissolve = () => {
  const bandRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colors = useRef({ surface: "white", accent: "red" });
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "start start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 1, restDelta: 0.0005 });

  const render = () => {
    const band = bandRef.current;
    const canvas = canvasRef.current;
    if (!band || !canvas) return;
    const width = band.clientWidth;
    const height = band.clientHeight;
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const hash = (x: number, y: number) => {
      let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    };
    const cell = 24;
    const columns = Math.ceil(width / cell);
    const rows = Math.ceil(height / cell);
    const lift = progress.get() * 2;
    for (let y = 0; y < rows; y++) {
      const depth = y / Math.max(1, rows - 1) + lift;
      if (depth > 1) break;
      const solid = depth <= 0.16;
      const fade = Math.min(1, Math.max(0, 1 - (depth - 0.16) / 0.84));
      if (!solid && fade <= 0) break;
      for (let x = 0; x < columns; x++) {
        if (!solid && ((x + y) % 2 !== 0 || hash(x, y) > fade)) continue;
        ctx.fillStyle = !solid && hash(x + 101, y + 57) < 0.06 ? colors.current.accent : colors.current.surface;
        ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    }
  };

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;
    const css = (rgb: number[]) => `rgb(${rgb.map((v) => Math.round(v * 255)).join(" ")})`;
    colors.current = { surface: css(readCssColor(band, "--foreground")), accent: css(readCssColor(band, "--accent")) };
    render();
    const observer = new ResizeObserver(render);
    observer.observe(band);
    return () => observer.disconnect();
  });
  useMotionValueEvent(progress, "change", render);

  return (
    <div ref={bandRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[34svh] sm:z-30">
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
};

export default function ProductCarAeroScroll({
  title = "SF-26",
  titleAccent = "Forty-four",
  description = "Ferrari's 2026 challenger. New rules, a new power unit, and a seven-time world champion in the cockpit.",
  primaryButton = { text: "Where the air hits", href: "#aero" },
  backWord = "44",
  introLabel = "The idea",
  introTitle = "Built for a new",
  introTitleAccent = "era",
  introDescription = "For 2026 Formula 1 rewrote the rulebook: smaller, lighter cars, wings that move, and a power unit that is half electric. The SF-26 is Ferrari's answer.",
  statsLabel = "By the numbers",
  stats = [
    { value: 1000, suffix: "PS", label: "Power" },
    { value: 2.6, decimals: 1, suffix: "s", label: "0–100 km/h" },
    { value: 350, suffix: "km/h", label: "Top speed" },
    { value: 768, suffix: "kg", label: "Minimum weight" },
    { value: 50, suffix: "%", label: "Electric power" },
  ],
  aeroLabel = "Aerodynamics",
  aeroTitle = "Where the air",
  aeroTitleAccent = "hits",
  steps = [
    { title: "Stagnation", description: "At the front wing the air stops dead. The highest pressure on the whole car." },
    { title: "Over the halo", description: "The flow speeds up over the cockpit and the airbox, feeding the engine and the rear of the car." },
    { title: "The rear wing", description: "In 2026 the wings move: closed for grip in the corners, open on the straights to shed drag." },
  ],
  legendLabel = "In the tunnel",
  speedLabel = "km/h air",
  downforceLabel = "kg downforce (est.)",
  maxSpeed = 330,
  maxDownforce = 2000,
  credit = "SF-26 model by vecarz (Sketchfab), CC BY-NC-SA 4.0",
  media = "model",
  modelSrc = `${BUCKET}/sf26.glb`,
  productImageSrc = `${BUCKET}/race-car-front-1600.webp`,
  productImageAlt = "The race car from the front",
  className = "",
}: ProductCarAeroScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef<HTMLParagraphElement>(null);
  const forceRef = useRef<HTMLParagraphElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const span = useRef({ height: 1, view: 1 });
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end start"] });
  const away = useTransform(scrollYProgress, (p) => Math.min(1, Math.max(0, (p * span.current.height) / (span.current.view * 0.9))));
  const backOpacity = useTransform(away, (v) => 1 - v);
  const backY = useTransform(away, (v) => `${-v * 12}vh`);

  const poses = useMemo(() => {
    const all: Record<string, CarPose> = { ...POSES };
    steps.forEach((_, i) => {
      const at = steps.length > 1 ? i / (steps.length - 1) : 1;
      all[`aero${i}`] = { ...AERO[Math.round(at * (AERO.length - 1))], wind: 0.5 + 0.5 * at, step: i };
    });
    return all;
  }, [steps]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => (span.current = { height: root.offsetHeight, view: innerHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const onFrame = ({ speed, step }: CarFrame) => {
    if (speedRef.current) speedRef.current.textContent = String(speed);
    if (forceRef.current) forceRef.current.textContent = String(Math.round(maxDownforce * Math.pow(speed / maxSpeed, 2)));
    stepsRef.current?.querySelectorAll("li").forEach((li, i) => li.toggleAttribute("data-on", i === step));
  };

  return (
    <section aria-label={title} className={`relative text-foreground ${className}`}>
      <div ref={rootRef} data-scene className="relative isolate">
        <CheckerDissolve />
        <div aria-hidden="true" className="sticky top-0 z-0 h-svh overflow-hidden">
          <ContourLines />
          <motion.div style={{ opacity: backOpacity, y: backY }} className="pointer-events-none absolute inset-0 grid place-items-center pb-[14vh]">
            <p className="font-[family-name:var(--font-heading)] text-[clamp(13.75rem,40vw,42.5rem)] !font-light leading-none tracking-[-0.06em] opacity-[0.07] [font-stretch:125%]">{backWord}</p>
          </motion.div>
          {media === "model" ? (
            <CarAeroStage src={modelSrc} root={rootRef} poses={poses} maxSpeed={maxSpeed} onFrame={onFrame} />
          ) : (
            <>
              <Media src={productImageSrc} alt={productImageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-black/45" />
            </>
          )}
        </div>

        <div className="relative z-[1] -mt-[100svh] h-svh px-[var(--gutter)]">
          <div data-car-pose="hero" className="pointer-events-none absolute left-0 top-[50vh] size-px" />
          <div data-car-pose="heroOut" className="pointer-events-none absolute left-0 top-[90%] size-px" />
          <div className="relative flex h-full items-end pb-[9vh]">
            <div className="flex w-full flex-col items-start justify-between gap-[30px] lg:flex-row lg:items-end">
              <h2 className="my-[22px] mb-[26px] text-[clamp(2.5rem,6vw,6.5rem)] font-light leading-[0.94] tracking-[-0.04em] [font-stretch:125%]">
                <div>{title}</div>
                {titleAccent && <div className="text-accent">{titleAccent}</div>}
              </h2>
              <Reveal className="grid justify-items-start gap-[22px] lg:justify-items-end lg:text-right">
                {description && <p className="max-w-[300px] text-[0.875rem] leading-[1.6] text-foreground/60">{description}</p>}
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-secondary">
                    <p className="btn-label">{primaryButton.text}</p>
                    <div aria-hidden="true" className="btn-dot" />
                  </a>
                )}
              </Reveal>
            </div>
          </div>
        </div>

        <div className="relative z-[1] flex min-h-svh items-center px-[var(--gutter)]">
          <div data-car-pose="intro" className="pointer-events-none absolute left-0 top-1/2 size-px" />
          <div className="max-w-[540px]">
            {introLabel && (
              <Reveal>
                <Kicker text={introLabel} />
              </Reveal>
            )}
            <Reveal>
              <Title title={introTitle} accent={introTitleAccent} className="my-[22px] mb-[26px] max-w-[7em] text-[clamp(2.5rem,6vw,6.5rem)]" />
            </Reveal>
            {introDescription && (
              <Reveal>
                <p className="max-w-[380px] text-[length:var(--text-body)] leading-[1.65] text-foreground/60">{introDescription}</p>
              </Reveal>
            )}
          </div>
        </div>

        <div className="relative z-[1] h-svh px-[var(--gutter)]">
          <div data-car-pose="stats" className="pointer-events-none absolute left-0 top-[35%] size-px" />
          <div className="relative flex h-full items-end pb-[8vh]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[calc(var(--gutter)*-1)] bottom-0 h-[46vh] bg-linear-to-b from-background/0 via-background/85 to-background/0 [mask-image:linear-gradient(90deg,transparent,black_18%,black_82%,transparent)]" />
            {statsLabel && (
              <Reveal className="absolute left-0 top-[15vh]">
                <Kicker text={statsLabel} />
              </Reveal>
            )}
            <div className="relative grid w-full grid-cols-2 gap-y-2 border-t border-border lg:grid-cols-5">
              {stats.map((stat, i) => (
                <Reveal key={i} className="pr-[18px] pt-6">
                  <div className="flex items-start font-[family-name:var(--font-heading)] text-[length:var(--text-stat)] !font-light leading-none tracking-[-0.045em] tabular-nums [font-stretch:125%]">
                    <Count stat={stat} />
                    {stat.suffix && <p className="ml-2 font-[family-name:var(--font-body)] text-[length:var(--text-small)] font-semibold tracking-normal text-accent [font-stretch:100%]">{stat.suffix}</p>}
                  </div>
                  <p className="mt-3 text-[length:var(--text-small)] text-foreground/60">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div id="aero" className="relative z-[1] h-[200svh] px-[var(--gutter)]">
          {steps.map((_, i) => (
            <div key={i} data-car-pose={`aero${i}`} style={{ top: `${steps.length > 1 ? 12 + (66 * i) / (steps.length - 1) : 45}%` }} className="pointer-events-none absolute left-0 size-px" />
          ))}
          <div className="sticky top-0 flex h-svh items-start justify-between pt-[12vh] lg:pt-[16vh]">
            <div>
              {aeroLabel && (
                <Reveal>
                  <Kicker text={aeroLabel} />
                </Reveal>
              )}
              <Reveal>
                <Title title={aeroTitle} accent={aeroTitleAccent} className="my-[22px] mb-[26px] max-w-[7.5em] text-[clamp(2.5rem,6vw,6.5rem)]" />
              </Reveal>
              <Reveal className="hidden lg:block">
                <ol ref={stepsRef} className="mt-[34px] grid max-w-[380px] gap-4 rounded-[var(--radius-card)] border border-border bg-glass px-[22px] py-5">
                  {steps.map((step, i) => (
                    <li key={i} className="border-l border-border pl-[18px] text-[0.875rem] leading-[1.6] text-foreground/60 transition-colors duration-[400ms] data-[on]:border-accent data-[on]:text-foreground">
                      <p className="mb-0.5 text-[0.8125rem] font-bold text-foreground">{step.title}</p>
                      <p>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
            <Reveal className="absolute bottom-[6vh] left-0 w-auto rounded-[var(--radius-card)] border border-border bg-glass px-[22px] py-5 lg:bottom-[10vh] lg:left-auto lg:right-0 lg:w-[290px]">
              <Kicker text={legendLabel} />
              <div className="mt-4 flex gap-[30px]">
                <div>
                  <p ref={speedRef} className="font-[family-name:var(--font-heading)] text-[1.875rem] !font-light tracking-[-0.04em] tabular-nums [font-stretch:125%]">
                    0
                  </p>
                  <p className="text-[0.6875rem] leading-[1.58] text-foreground/60">{speedLabel}</p>
                </div>
                <div>
                  <p ref={forceRef} className="font-[family-name:var(--font-heading)] text-[1.875rem] !font-light tracking-[-0.04em] tabular-nums [font-stretch:125%]">
                    0
                  </p>
                  <p className="text-[0.6875rem] leading-[1.58] text-foreground/60">{downforceLabel}</p>
                </div>
              </div>
              {credit && media === "model" && <p className="mt-4 text-[0.5625rem] uppercase tracking-[0.06em] text-foreground/30">{credit}</p>}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
