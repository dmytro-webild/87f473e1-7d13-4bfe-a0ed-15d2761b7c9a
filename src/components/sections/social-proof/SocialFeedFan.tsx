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

const BUCKET = "https://storage.googleapis.com/webild/default/templates/racing-driver";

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
  badge = "44",
  title = "What's up",
  titleAccent = "on socials",
  items = [
    { imageSrc: `${BUCKET}/varsity-jacket-street-1600.webp`, imageAlt: "Street style in a varsity jacket", href: "https://instagram.com" },
    { imageSrc: `${BUCKET}/neon-night-portrait-1600.webp`, imageAlt: "Night portrait under neon lights", href: "https://instagram.com" },
    { imageSrc: `${BUCKET}/paddock-smile-1600.webp`, imageAlt: "Smiling in the paddock", href: "https://instagram.com" },
    { imageSrc: `${BUCKET}/cockpit-seat-1600.webp`, imageAlt: "In the cockpit of the race car", href: "https://instagram.com" },
    { imageSrc: `${BUCKET}/bulldog-at-home-1600.webp`, imageAlt: "At home with his bulldog", href: "https://instagram.com" },
    { imageSrc: `${BUCKET}/podium-celebration-1600.webp`, imageAlt: "Celebrating on the podium", href: "https://instagram.com" },
    { imageSrc: `${BUCKET}/grid-walk-1600.webp`, imageAlt: "Walking onto the grid", href: "https://instagram.com" },
  ],
  description = "Follow Lewis on social media",
  links = [
    { text: "Instagram", href: "https://instagram.com" },
    { text: "X", href: "https://x.com" },
    { text: "TikTok", href: "https://tiktok.com" },
    { text: "YouTube", href: "https://youtube.com" },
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
