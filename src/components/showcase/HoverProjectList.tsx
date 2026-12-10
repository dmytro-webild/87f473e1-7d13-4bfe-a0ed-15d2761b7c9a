"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type HoverProjectListItem = {
  title: string;
  meta?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

export type HoverProjectListProps = {
  items: HoverProjectListItem[];
  columns?: string[];
  cursorLabel?: string;
  initialActive?: number;
  ariaLabel?: string;
  className?: string;
};

const SLIDE = { duration: 0.5, ease: "power2.inOut" };

const HoverProjectList = ({ items, columns, cursorLabel, initialActive, ariaLabel = "Projects", className }: HoverProjectListProps) => {
  const listRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<(index: number | null) => void>(() => {});
  const [active, setActive] = useState<number | null>(null);
  const metaCount = Math.max(columns ? columns.length - 1 : 0, ...items.map((item) => item.meta?.length ?? 0));
  const template = metaCount === 3 ? "minmax(0,45fr) minmax(0,18fr) minmax(0,18fr) minmax(0,19fr)" : `minmax(0,45fr)${` minmax(0,${(55 / Math.max(metaCount, 1)).toFixed(2)}fr)`.repeat(metaCount)}`;

  useEffect(() => {
    const follower = followerRef.current;
    const stack = stackRef.current;
    const list = listRef.current;
    if (!follower || !stack || !list || !window.matchMedia("(hover: hover)").matches || getComputedStyle(follower).display === "none") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    items.forEach((item) => {
      new Image().src = item.imageSrc;
    });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(follower, "x", { duration: reduce ? 0 : 0.6, ease: "power3" });
    const yTo = gsap.quickTo(follower, "y", { duration: reduce ? 0 : 0.6, ease: "power3" });
    let current: number | null = null;
    let clearTimer = 0;

    showRef.current = (index) => {
      window.clearTimeout(clearTimer);
      const previous = current;
      current = index;
      setActive(index);
      if (index === null) {
        clearTimer = window.setTimeout(() => stack.replaceChildren(), 500);
        return;
      }
      if (index === previous) return;
      const dir = previous === null ? 0 : index > previous ? 1 : -1;
      const img = document.createElement("img");
      img.src = items[index].imageSrc;
      img.alt = items[index].imageAlt ?? items[index].title;
      img.className = "absolute inset-0 h-full w-full object-cover";
      Array.from(stack.children).forEach((old) => {
        gsap.to(old, { ...SLIDE, duration: reduce ? 0 : SLIDE.duration, yPercent: dir >= 0 ? -100 : 100, onComplete: () => old.remove() });
      });
      stack.appendChild(img);
      if (dir !== 0 && !reduce) gsap.fromTo(img, { yPercent: dir * 100 }, { ...SLIDE, yPercent: 0 });
    };

    const row = initialActive === undefined ? null : list.children[initialActive];
    if (row) {
      const rect = row.getBoundingClientRect();
      gsap.set(follower, { x: rect.left + rect.width * 0.6, y: rect.top + rect.height / 2 });
      showRef.current(initialActive as number);
    }
    const onMove = (event: MouseEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.clearTimeout(clearTimer);
      window.removeEventListener("mousemove", onMove);
      gsap.killTweensOf(follower);
      stack.replaceChildren();
      showRef.current = () => {};
    };
  }, [items, initialActive]);

  return (
    <div aria-label={ariaLabel} className={cn("w-full text-foreground", className)}>
      {columns && (
        <div style={{ gridTemplateColumns: template } as CSSProperties} className="hidden gap-x-[1.5rem] pb-[0.875rem] border-b border-border/60 lg:grid">
          {columns.map((column, i) => (
            <p key={i} className="truncate text-[length:var(--text-small)] font-bold uppercase tracking-[0.08em] text-accent">{column}</p>
          ))}
        </div>
      )}
      <div ref={listRef} onMouseLeave={() => showRef.current(null)} className="border-b border-border">
        {items.map((item, index) => (
          <a
            key={`${item.title}-${index}`}
            href={item.href ?? "#"}
            onMouseEnter={() => showRef.current(index)}
            style={{ "--cols": template } as CSSProperties}
            className={cn(
              "group flex flex-col gap-[1rem] border-t border-border py-[1.25rem] transition-all duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] lg:grid lg:grid-cols-[var(--cols)] lg:items-center lg:gap-x-[1.5rem] lg:py-[1.5rem]",
              active !== null && active !== index && "opacity-35",
            )}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-muted border border-border lg:hidden">
              <img src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <h3 className="font-[family-name:var(--font-heading)] font-light uppercase tracking-[-0.03em] [font-stretch:var(--heading-stretch)] -mb-[0.06em] min-w-0 truncate pb-[0.12em] text-[clamp(1.5rem,3.2vw,2.75rem)] transition-colors duration-300 group-hover:text-accent">
              {item.title}
            </h3>
            {!!item.meta?.length && (
              <div className="flex flex-wrap gap-x-[1rem] gap-y-[0.25rem] text-foreground/60 lg:contents lg:text-foreground/70">
                {item.meta.map((value, i) => (
                  <p key={i} className="truncate text-[length:var(--text-body)] font-sans">{value}</p>
                ))}
              </div>
            )}
          </a>
        ))}
      </div>
      <div ref={followerRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50 hidden w-[22rem] lg:block">
        <div
          className={cn(
            "relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-2xl transition-[scale,opacity] duration-[600ms] ease-[cubic-bezier(0.625,0.05,0,1)]",
            active === null ? "scale-0 opacity-0" : "scale-100 opacity-100",
          )}
        >
          <div ref={stackRef} className="absolute inset-0" />
          {cursorLabel && (
            <div className="absolute inset-x-0 bottom-[1rem] flex justify-center">
              <p
                className={cn(
                  "rounded-full bg-accent px-4 py-1.5 text-[length:var(--text-small)] font-bold uppercase tracking-wider text-accent-foreground shadow-xl transition-[translate,opacity] duration-[600ms] ease-[cubic-bezier(0.625,0.05,0,1)]",
                  active === null ? "translate-y-[1rem] opacity-0" : "translate-y-0 opacity-100",
                )}
              >
                {cursorLabel}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HoverProjectList;
