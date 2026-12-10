import { motion, useReducedMotion } from "motion/react";
import ContourLines from "@/components/kit/ContourLines";
import Media from "@/components/kit/Media";
import WordmarkMarquee, { type Wordmark } from "@/components/kit/WordmarkMarquee";
import { SIGNATURE_PATH } from "@/components/kit/racingPaths";

type Link = { text: string; href: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void };

type FooterSignaturePanelProps = {
  title?: string;
  titleAccent?: string;
  signaturePath?: string;
  imageSrc?: string;
  imageAlt?: string;
  pagesLabel?: string;
  pages?: Link[];
  highlight?: Link;
  followLabel?: string;
  socials?: Link[];
  marquee?: Wordmark[];
  primaryButton?: Link;
  legal?: string;
  legalLinks?: Link[];
  className?: string;
};

const RISE = { type: "spring" as const, stiffness: 90, damping: 26 };

const Column = ({ label, links, highlight, side, delay }: { label: string; links: Link[]; highlight?: Link; side: string; delay: number }) => {
  const reduce = useReducedMotion();
  return (
    <motion.nav
      aria-label={label}
      initial={reduce ? false : { opacity: 0, y: "0.75rem" }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0% 0% -15% 0%" }}
      transition={{ ...RISE, delay }}
      className={`absolute top-[46%] z-[3] hidden w-[22vw] flex-col items-center gap-[0.2rem] lg:flex ${side}`}
    >
      <p className="mb-[0.9rem] text-[length:var(--text-label)] font-bold uppercase tracking-[0.08em] text-deep-foreground/55">{label}</p>
      {links.map((link, i) => (
        <a key={i} href={link.href} {...(/^https?:/.test(link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.12] [font-stretch:100%] transition-colors duration-200 hover:text-accent">
          {link.text}
        </a>
      ))}
      {highlight && (
        <a href={highlight.href} onClick={highlight.onClick} className="mt-[1.4rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.12] text-accent [font-stretch:100%]">
          {highlight.text}
        </a>
      )}
    </motion.nav>
  );
};

export default function FooterSignaturePanel({
  title = "TEST IT.",
  titleAccent = "TRUST IT.",
  signaturePath = SIGNATURE_PATH,
  imageSrc = "https://img.b2bpic.net/free-photo/front-view-female-doctor-white-medical-suit-working-writing-white-space_140725-84174.jpg",
  imageAlt = "Front view female doctor in white medical suit working and writing on white space",
  pagesLabel = "Services",
  pages = [
    { text: "Laboratory testing", href: "#product" },
    { text: "Quality assurance", href: "#product" },
    { text: "Regulatory compliance", href: "#product" },
    { text: "Product development", href: "#product" },
    { text: "Export & import support", href: "#product" },
    { text: "Applied research", href: "#gallery" },
  ],
  highlight = { text: "Send a sample", href: "#hero" },
  followLabel = "Follow on",
  socials = [
    { text: "LinkedIn", href: "https://linkedin.com" },
    { text: "Instagram", href: "https://instagram.com" },
    { text: "WhatsApp", href: "https://whatsapp.com" },
  ],
  marquee = [
    { name: "Agriculture", style: "spaced" },
    { name: "Food and spices", style: "soft" },
    { name: "Manufacturing", style: "condensed" },
    { name: "Water", style: "pill" },
    { name: "Oil and gas", style: "wide" },
    { name: "Public sector", style: "caps" },
  ],
  primaryButton = { text: "Send a sample", href: "#hero" },
  legal = "© 2026 Wasi Chemistry Solutions. All rights reserved",
  legalLinks = [
    { text: "Privacy policy", href: "#hero" },
    { text: "Terms", href: "#hero" },
  ],
  className = "",
}: FooterSignaturePanelProps) {
  const reduce = useReducedMotion();

  return (
    <footer aria-label={`${title} ${titleAccent}`} data-nav-light="top" className={`relative bg-[linear-gradient(var(--secondary),var(--secondary)_8%,var(--accent)_30%)] px-[1.4rem] pt-[4.5rem] text-accent-foreground ${className}`}>
      <div aria-hidden="true" className="absolute left-1/2 top-[2.6rem] z-[1] h-16 w-[min(34vw,460px)] -translate-x-1/2 rounded-t-[30px] bg-deep" />
      <motion.div
        initial={reduce ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -25% 0px" }}
        className="relative isolate min-h-[calc(100svh-7rem)] overflow-hidden rounded-[30px] bg-deep text-deep-foreground"
      >
        <ContourLines className="-z-[1]" />
        <div className="relative z-[3] pt-[9vh] text-center">
          {signaturePath && (
            <svg viewBox="0 0 600 400" aria-hidden="true" className="absolute left-1/2 top-[2vh] w-[min(22vw,300px)] -translate-x-[46%] overflow-visible">
              <motion.path
                d={signaturePath}
                variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
                transition={{ type: "spring", stiffness: 40, damping: 26, delay: 0.5 }}
                className="fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:12]"
              />
            </svg>
          )}
          <h2 className="relative text-[length:max(3rem,var(--text-h1))] leading-[0.9]">
            <div className="inline">{title}</div> {titleAccent && <strong className="font-[family-name:var(--font-serif)] font-normal text-accent">{titleAccent}</strong>}
          </h2>
        </div>
        {imageSrc && (
          <motion.div
            variants={{ hidden: { opacity: 0, y: "8%" }, shown: { opacity: 1, y: 0 } }}
            transition={{ ...RISE, delay: 0.15 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex h-[58%] justify-center lg:h-full"
          >
            <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" sizes="(min-width: 880px) 60vw, 100vw" className="h-full w-auto max-w-none object-contain object-bottom" />
          </motion.div>
        )}
        <Column label={pagesLabel} links={pages} highlight={highlight} side="left-[6vw]" delay={0.2} />
        <Column label={followLabel} links={socials} side="right-[6vw]" delay={0.28} />
        {marquee.length > 0 && <WordmarkMarquee items={marquee} run="46s" className="absolute inset-x-0 bottom-[6.5rem] z-[1] text-deep-foreground/70" />}
        {primaryButton && (
          <a href={primaryButton.href} onClick={primaryButton.onClick} className="btn-primary absolute bottom-[1.6rem] left-1/2 z-[4] !h-14 -translate-x-1/2 !whitespace-normal !px-[1.6rem] text-[0.9375rem]">
            <p className="btn-label">{primaryButton.text}</p>
            <p aria-hidden="true">↗</p>
          </a>
        )}
      </motion.div>
      <div className="flex flex-col gap-[0.6rem] px-[0.6rem] pb-4 pt-[0.9rem] text-[length:var(--text-small)] font-bold uppercase lg:flex-row lg:justify-between">
        <p>{legal}</p>
        <div className="flex gap-[1.6rem]">
          {legalLinks.map((link, i) => (
            <a key={i} href={link.href}>
              {link.text}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
