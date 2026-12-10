import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import WordmarkMarquee, { type Wordmark } from "@/components/kit/WordmarkMarquee";

type SocialProofBrushMarqueeProps = {
  brush?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
  items?: Wordmark[];
  className?: string;
};

const Words = ({ text, delay, className }: { text: string; delay: number; className: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true, margin: "0% 0% -15% 0%" }} className={className}>
      <div className="sr-only">{text}</div>
      <div aria-hidden="true" className="flex flex-wrap gap-x-[0.3em]">
        {text.split(" ").map((word, i) => (
          <motion.div
            key={i}
            variants={{ hidden: { opacity: 0, y: "0.35em" }, shown: { opacity: 1, y: 0 } }}
            transition={{ type: "spring", stiffness: 90, damping: 26, delay: delay + i * 0.09 }}
            className="inline-block"
          >
            {word}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default function SocialProofBrushMarquee({
  brush = "Collabs",
  title = "Partners",
  titleAccent = "&campaigns",
  description = "Lewis works with partners who share his drive for performance, craft and change, on the track and far beyond it.",
  items = [
    { name: "IWC", note: "Schaffhausen", style: "spaced" },
    { name: "Dior", style: "serif" },
    { name: "lululemon", style: "soft" },
    { name: "Monster", note: "Energy", style: "condensed" },
    { name: "Bell", style: "pill" },
    { name: "+44", style: "wide" },
    { name: "Almave", style: "serif-caps" },
    { name: "Mission", note: "44", style: "caps" },
  ],
  className = "",
}: SocialProofBrushMarqueeProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "center center"] });
  const paint = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 1, restDelta: 0.0005 });
  const brushClip = useTransform(paint, (p) => {
    const t = Math.min(1, Math.max(0, (p - 0.15) / 0.85));
    return `inset(0 ${(1 - t * t * (3 - 2 * t)) * 100}% 0 0)`;
  });

  return (
    <section ref={sectionRef} aria-label={`${title} ${titleAccent}`} data-nav-light className={`relative overflow-hidden bg-secondary pb-[16vh] pt-[18vh] text-secondary-foreground ${className}`}>
      {brush && (
        <motion.p aria-hidden="true" style={{ clipPath: reduce ? undefined : brushClip }} className="pointer-events-none absolute left-[4vw] top-[24vh] z-0 -rotate-12 font-[family-name:var(--font-script)] text-[22vw] leading-[0.8] text-accent opacity-95">
          {brush}
        </motion.p>
      )}
      <div className="relative z-[2] flex flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:gap-16">
        <h2 className="flex flex-col text-[length:var(--text-h2)] leading-[0.88]">
          <Words text={title} delay={0} className="" />
          {titleAccent && <Words text={titleAccent} delay={0.12} className="font-[family-name:var(--font-serif)]" />}
        </h2>
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: "0.75rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0% 0% -15% 0%" }}
            transition={{ type: "spring", stiffness: 90, damping: 26, delay: 0.3 }}
            className="max-w-[30rem] text-[length:var(--text-body-lg)] leading-[1.45] lg:mr-[12vw]"
          >
            {description}
          </motion.p>
        )}
      </div>
      {items.length > 0 && <WordmarkMarquee items={items} className="relative z-[2] mt-[14vh]" />}
    </section>
  );
}
