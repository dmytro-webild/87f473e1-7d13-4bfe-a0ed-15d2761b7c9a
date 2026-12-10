import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Media from "@/components/kit/Media";

type Item = { imageSrc: string; imageAlt?: string; href?: string };
type Link = { text: string; href: string };

type SocialFeedFanProps = {
  badge?: string;
  title?: string;
  titleAccent?: string;
  items?: Item[];
  description?: string;
  links?: Link[];
  className?: string;
};

const Words = ({ text, delay, className = "" }: { text: string; delay: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true, margin: "0% 0% -15% 0%" }} className={className}>
      <div className="sr-only">{text}</div>
      <div aria-hidden="true" className="flex flex-wrap justify-center gap-x-[0.3em]">
        {text.split(" ").map((word, i) => (
          <motion.div key={i} variants={{ hidden: { opacity: 0, y: "0.35em" }, shown: { opacity: 1, y: 0 } }} transition={{ type: "spring", stiffness: 90, damping: 26, delay: delay + i * 0.09 }} className="inline-block">
            {word}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const FanCard = ({ item, offset, fan, narrow }: { item: Item; offset: number; fan: MotionValue<number>; narrow: { current: boolean } }) => {
  const transform = useTransform(fan, (p) => `translateY(${(1 - p) * 30 + Math.abs(offset) * 2 * p}%) rotate(${offset * (narrow.current ? 9 : 11) * p}deg)`);
  return (
    <motion.a
      href={item.href ?? "#"}
      target={item.href ? "_blank" : undefined}
      rel={item.href ? "noopener noreferrer" : undefined}
      style={{ transform, zIndex: 10 - Math.round(Math.abs(offset)) }}
      className="absolute left-1/2 top-[8%] -ml-[23vw] block aspect-[9/15] w-[46vw] origin-[50%_160%] overflow-hidden rounded-[22px] shadow-2xl shadow-black/20 will-change-transform lg:-ml-[min(12.5vw,180px)] lg:w-[min(25vw,360px)] lg:rounded-[34px]"
    >
      <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" sizes="(min-width: 880px) 25vw, 46vw" className="block size-full object-cover" />
    </motion.a>
  );
};

export default function SocialFeedFan({
  badge = "WCS",
  title = "Follow Wasi",
  titleAccent = "Chemistry",
  items = [
    { imageSrc: "https://img.b2bpic.net/free-photo/medical-team-doctor-s-office_23-2148168386.jpg", imageAlt: "Medical team in a doctors office", href: "https://linkedin.com" },
    { imageSrc: "https://img.b2bpic.net/free-photo/watercolor-paint-background-holi-festival_23-2148093780.jpg", imageAlt: "Watercolor paint background for holi festival", href: "https://linkedin.com" },
    { imageSrc: "https://img.b2bpic.net/free-photo/scientist-conducting-gel-electrophoresis-biological-process-as-part-research_181624-1265.jpg", imageAlt: "Scientist conducting the gel electrophoresis biological process as part of research", href: "https://instagram.com" },
    { imageSrc: "https://img.b2bpic.net/free-photo/lab-glassware-with-blue-red-liquid-arrangement_23-2149510726.jpg", imageAlt: "Lab glassware with blue and red liquid arrangement", href: "https://instagram.com" },
    { imageSrc: "https://img.b2bpic.net/free-photo/chemical-reaction-with-dry-ice-red-liquid-laboratory-jar_1308-189136.jpg", imageAlt: "Chemical reaction with dry ice and red liquid", href: "https://linkedin.com" },
    { imageSrc: "https://img.b2bpic.net/free-photo/still-life-arrangement-test-tubes_23-2149132609.jpg", imageAlt: "Still life arrangement of test tubes", href: "https://whatsapp.com" },
    { imageSrc: "https://img.b2bpic.net/free-photo/chemistry-flasks-row-with-different-colored-dangerous-toxic-liquid-them_181624-2954.jpg?_wi=3", imageAlt: "Chemistry flasks row with colorful liquids", href: "https://whatsapp.com" },
  ],
  description = "Follow Wasi Chemistry on social media and messaging",
  links = [
    { text: "LinkedIn", href: "https://linkedin.com" },
    { text: "Instagram", href: "https://instagram.com" },
    { text: "WhatsApp", href: "https://whatsapp.com" },
  ],
  className = "",
}: SocialFeedFanProps) {
  const reduce = useReducedMotion();
  const fanRef = useRef<HTMLDivElement>(null);
  const narrow = useRef(false);
  const { scrollYProgress } = useScroll({ target: fanRef, offset: ["start end", "center center"] });
  const sprung = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 1, restDelta: 0.0005 });
  const fan = useTransform(sprung, (p) => {
    if (reduce) return 1;
    const t = Math.min(1, Math.max(0, (p - 0.1) / 0.9));
    return t * t * (3 - 2 * t);
  });

  useLayoutEffect(() => {
    const measure = () => (narrow.current = innerWidth < 880);
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  return (
    <section aria-label={`${title} ${titleAccent}`} data-nav-light className={`relative overflow-hidden bg-secondary pb-[10vh] pt-[16vh] text-center text-secondary-foreground lg:pt-[12vh] ${className}`}>
      {badge && (
        <p aria-hidden="true" className="inline-block -skew-x-[10deg] font-[family-name:var(--font-heading)] text-[1.875rem] !font-black tracking-[-0.06em] text-accent [font-stretch:125%]">
          {badge}
        </p>
      )}
      <h2 className="mt-[1.4rem] flex flex-col items-center px-6 text-[length:var(--text-h2)] leading-[0.9]">
        <Words text={title} delay={0} />
        {titleAccent && <Words text={titleAccent} delay={0.12} className="font-[family-name:var(--font-serif)]" />}
      </h2>
      <div ref={fanRef} className="relative mt-[6vh] h-[min(62vh,600px)] overflow-hidden [mask-image:linear-gradient(black_88%,transparent)]">
        {items.map((item, i) => (
          <FanCard key={i} item={item} offset={i - (items.length - 1) / 2} fan={fan} narrow={narrow} />
        ))}
      </div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: "0.75rem" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0% 0% -15% 0%" }}
        transition={{ type: "spring", stiffness: 90, damping: 26, delay: 0.2 }}
        className="relative z-[2] mt-[4vh] px-6"
      >
        {description && <p className="font-[family-name:var(--font-serif)] text-[clamp(1.375rem,2vw,2rem)]">{description}</p>}
        <ul className="mt-[1.4rem] flex flex-wrap justify-center gap-x-[2.4rem] gap-y-3 text-[length:var(--text-label)]">
          {links.map((link, i) => (
            <li key={i}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn-link">
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
