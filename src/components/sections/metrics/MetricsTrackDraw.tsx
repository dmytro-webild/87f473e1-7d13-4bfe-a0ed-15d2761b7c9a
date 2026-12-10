import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import ContourLines from "@/components/kit/ContourLines";
import { SPA_TRACK } from "@/components/kit/racingPaths";

type Item = { label: string; value: string; suffix?: string };
type Counter = { label: string; to: number; decimals?: number; suffix?: string };

type MetricsTrackDrawProps = {
  label?: string;
  title?: string;
  titleAccent?: string;
  trackPath?: string;
  counter?: Counter;
  items?: Item[];
  className?: string;
};

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function MetricsTrackDraw({
  label = "Next race · Round 13",
  title = "Spa",
  titleAccent = "Francorchamps",
  trackPath = SPA_TRACK,
  counter = { label: "Distance", to: 7.004, decimals: 3, suffix: "km" },
  items = [
    { label: "Turns", value: "19" },
    { label: "Race laps", value: "44" },
    { label: "Lap record", value: "1:46.286" },
  ],
  className = "",
}: MetricsTrackDrawProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const runRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start center", "end end"] });
  const draw = useTransform(scrollYProgress, (p) => smooth(0.02, 0.86, p));
  const fill = useTransform(scrollYProgress, (p) => 0.16 * smooth(0.86, 0.98, p));

  useLayoutEffect(() => {
    const path = runRef.current;
    const svg = svgRef.current;
    if (!path || !svg) return;
    const b = path.getBBox();
    svg.setAttribute("viewBox", `${b.x - 40} ${b.y - 40} ${b.width + 80} ${b.height + 80}`);
  }, [trackPath]);

  const place = (d: number) => {
    const path = runRef.current;
    const dot = dotRef.current;
    if (path && dot) {
      const point = path.getPointAtLength(path.getTotalLength() * d);
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      dot.style.opacity = d > 0.002 && d < 0.998 ? "1" : "0";
    }
    if (countRef.current && counter) countRef.current.textContent = (counter.to * d).toFixed(counter.decimals ?? 0);
  };
  useMotionValueEvent(draw, "change", place);

  return (
    <section ref={sectionRef} aria-label={`${title} ${titleAccent}`} className={`relative overflow-x-clip text-foreground ${className}`}>
      <ContourLines />
      <div className="relative flex flex-col items-center gap-[7vh] px-6 pb-[18vh] pt-[20vh]">
        <div className="relative z-[2] text-center">
          {label && <p className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.1em] text-accent">{label}</p>}
          <h2
            style={{ "--fit": `${160 / Math.max(1, ...`${title} ${titleAccent ?? ""}`.trim().split(/\s+/).map((w) => w.length))}vw` } as React.CSSProperties}
            className="mt-[0.8rem] flex flex-wrap items-baseline justify-center gap-x-[0.25em] text-[length:min(var(--text-h1),var(--fit))] leading-[0.9] lg:text-[length:var(--text-h1)]"
          >
            <div>{title}</div>
            {titleAccent && <div className="font-[family-name:var(--font-serif)] font-bold text-accent">{titleAccent}</div>}
          </h2>
        </div>
        {trackPath && (
          <svg ref={svgRef} aria-hidden="true" preserveAspectRatio="xMidYMid meet" className="relative z-[1] h-[44vh] w-[92vw] overflow-visible lg:h-[64vh] lg:w-[min(80vw,75rem)]">
            <motion.path d={trackPath} style={{ fillOpacity: fill }} className="fill-accent stroke-none" />
            <path ref={runRef} d={trackPath} className="fill-none stroke-foreground/15 [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:7] [vector-effect:non-scaling-stroke]" />
            <motion.path d={trackPath} style={{ pathLength: draw }} className="fill-none stroke-accent/20 [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:22]" />
            <motion.path d={trackPath} style={{ pathLength: draw }} className="fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:6]" />
            <circle ref={dotRef} r="9" className="fill-foreground stroke-foreground/25 opacity-0 [stroke-width:10]" />
          </svg>
        )}
        <dl className="relative z-[2] grid grid-cols-2 gap-x-8 gap-y-5 text-center lg:grid-cols-[repeat(4,minmax(120px,1fr))] lg:gap-[3vw]">
          {counter && (
            <div>
              <dt className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.1em] text-foreground/50">{counter.label}</dt>
              <dd className="mt-2 flex items-baseline justify-center whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-stat-sm)] !font-light tracking-[-0.04em] tabular-nums [font-stretch:125%]">
                <p ref={countRef}>{(0).toFixed(counter.decimals ?? 0)}</p>
                {counter.suffix && <p className="ml-1.5 font-[family-name:var(--font-body)] text-[length:var(--text-small)] font-bold tracking-normal text-accent [font-stretch:100%]">{counter.suffix}</p>}
              </dd>
            </div>
          )}
          {items.map((item, i) => (
            <div key={i}>
              <dt className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.1em] text-foreground/50">{item.label}</dt>
              <dd className="mt-2 flex items-baseline justify-center whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-stat-sm)] !font-light tracking-[-0.04em] tabular-nums [font-stretch:125%]">
                <p>{item.value}</p>
                {item.suffix && <p className="ml-1.5 font-[family-name:var(--font-body)] text-[length:var(--text-small)] font-bold tracking-normal text-accent [font-stretch:100%]">{item.suffix}</p>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
