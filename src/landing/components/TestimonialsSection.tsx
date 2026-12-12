"use client";

import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { bind } from "../lib/bind";
import { useLocale, type Locale } from "../lib/i18n";
import {
  applyTrackTransform,
  attachPointerDragListeners,
  attachWheelHorizontal,
  attachWindowResize,
  childBlocks,
  cmsIgnoreAttrs,
  dupCardKey,
  dupSetKeys,
  findTestimonialCardHovered,
  isMainBlock,
  isNonPrimaryMouseDown,
  marqueeRegionClass,
  marqueeSpeedPx,
  readBlockCopy,
  readTestimonialItem,
  readTestimonialsConfig,
  regionProps,
  revealUp,
  wrapTrackOffset,
  type LandingBlock,
  type SectionComponentProps,
} from "../lib/helpers";

function TestimonialCard({
  block,
  locale,
  isDuplicate,
  onCardHover,
}: {
  block: LandingBlock;
  locale: Locale;
  isDuplicate?: boolean;
  onCardHover: (hovered: boolean) => void;
}) {
  const info = readTestimonialItem(block, locale);
  const directBind = !isDuplicate && !info.isEn;

  return (
    <article
      onMouseEnter={() => onCardHover(true)}
      onMouseLeave={() => onCardHover(false)}
      className="bsk-testimonial-card flex h-full w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141518] p-5 transition-colors duration-200 hover:border-[#FF6B35]/45 hover:bg-[#16181D] sm:w-[370px] sm:p-7 lg:w-[400px]"
    >
      <div>
        <Quote className="h-6 w-6 fill-[#FF6B35] text-[#FF6B35]" aria-hidden="true" />
        <p className="mt-4 text-sm leading-relaxed text-[#E5E7EB] sm:text-[15px]">
          {directBind ? <span>{bind(block, "description")}</span> : <span>{info.quoteCopy}</span>}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3.5 border-t border-white/[0.08] pt-4">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1B1D24] font-mono text-xs font-bold text-[#FF8A5B]"
        >
          {info.initials}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-display text-sm font-bold text-[#F9FAFB]">
            {!isDuplicate ? <span>{bind(block, "title")}</span> : <span>{info.authorName}</span>}
          </h3>
          <p className="truncate text-xs text-[#9CA3AF]">
            {directBind ? <span>{bind(block, "subtitle")}</span> : <span>{info.bikeLabel}</span>}
          </p>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  reverse,
  locale,
  ariaLabel,
}: {
  items: LandingBlock[];
  reverse?: boolean;
  locale: Locale;
  ariaLabel: string;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);

  const offsetPxRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastClientXRef = useRef(0);
  const velocityPxRef = useRef(0);
  const setWidthRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let initialized = false;

    const measure = () => {
      const single = track.scrollWidth / 3;
      if (single > 0) {
        setWidthRef.current = single;
        if (!initialized && reverse) {
          offsetPxRef.current = -210;
        }
        initialized = true;
        offsetPxRef.current = wrapTrackOffset(offsetPxRef.current, single);
        applyTrackTransform(track, offsetPxRef.current);
      }
    };

    measure();
    return attachWindowResize(measure);
  }, [items.length, reverse]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const baseSpeed = marqueeSpeedPx(reverse);
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const setWidth = setWidthRef.current;

      if (setWidth > 0 && !isDraggingRef.current) {
        if (Math.abs(velocityPxRef.current) > 0.25) {
          offsetPxRef.current = wrapTrackOffset(
            offsetPxRef.current + velocityPxRef.current,
            setWidth,
          );
          velocityPxRef.current *= 0.92;
        } else {
          velocityPxRef.current = 0;
          if (!isHoveredRef.current && baseSpeed !== 0) {
            offsetPxRef.current = wrapTrackOffset(
              offsetPxRef.current + baseSpeed * dt,
              setWidth,
            );
          }
        }
        applyTrackTransform(track, offsetPxRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reverse]);

  useEffect(() => {
    if (!isDragging) return;
    const track = trackRef.current;

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - lastClientXRef.current;
      lastClientXRef.current = e.clientX;
      velocityPxRef.current = dx * 0.75;

      const setWidth = setWidthRef.current;
      if (track && setWidth > 0) {
        offsetPxRef.current = wrapTrackOffset(offsetPxRef.current + dx, setWidth);
        applyTrackTransform(track, offsetPxRef.current);
      }
    };

    const finishDrag = (e: PointerEvent) => {
      isDraggingRef.current = false;
      setIsDragging(false);
      isHoveredRef.current = findTestimonialCardHovered(e.clientX, e.clientY);
    };

    return attachPointerDragListeners(onPointerMove, finishDrag);
  }, [isDragging]);

  useEffect(() => {
    const region = regionRef.current;
    const track = trackRef.current;
    if (!region || !track) return;

    return attachWheelHorizontal(region, (delta) => {
      const setWidth = setWidthRef.current;
      if (setWidth > 0) {
        offsetPxRef.current = wrapTrackOffset(offsetPxRef.current - delta, setWidth);
        applyTrackTransform(track, offsetPxRef.current);
      }
    });
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isNonPrimaryMouseDown(e.pointerType, e.button)) return;
    isDraggingRef.current = true;
    lastClientXRef.current = e.clientX;
    velocityPxRef.current = 0;
    setIsDragging(true);
  };

  return (
    <div
      ref={regionRef}
      {...regionProps(ariaLabel)}
      onPointerDown={onPointerDown}
      onDragStart={(e) => e.preventDefault()}
      className={marqueeRegionClass(isDragging)}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {items.map((reviewBlock, idx) => (
          <div key={reviewBlock.order ?? idx} className="flex pr-4 sm:pr-5">
            <TestimonialCard
              block={reviewBlock}
              locale={locale}
              onCardHover={(hovered) => {
                isHoveredRef.current = hovered;
              }}
            />
          </div>
        ))}

        {dupSetKeys().map((copyIdx) => (
          <div key={copyIdx} aria-hidden="true" {...cmsIgnoreAttrs()} className="flex">
            {items.map((reviewBlock, idx) => (
              <div key={dupCardKey(reviewBlock.order ?? idx, copyIdx)} className="flex pr-4 sm:pr-5">
                <TestimonialCard
                  block={reviewBlock}
                  locale={locale}
                  isDuplicate
                  onCardHover={(hovered) => {
                    isHoveredRef.current = hovered;
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsSection({ section, block }: SectionComponentProps) {
  const locale = useLocale();

  if (!isMainBlock(block)) return null;

  const cfg = readTestimonialsConfig(block, locale);
  const copy = readBlockCopy(block, locale);
  const reviews = childBlocks(section);
  const mid = Math.ceil(reviews.length / 2);
  const topRow = reviews.slice(0, mid);
  const bottomRow = reviews.slice(mid);

  return (
    <section
      id={cfg.sectionId}
      className="bsk-dark-section relative overflow-x-clip bg-[linear-gradient(to_bottom,#090A0D_0%,#0B0D12_50%,#090A0D_100%)] text-[#F9FAFB]"
    >
      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-[1440px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28 xl:px-14">
        <div {...revealUp(0)} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#FF6B35]" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B35] uppercase">
              {copy.isEn ? <span>{copy.headB}</span> : <span>{bind(block, "subtitle")}</span>}
            </p>
            <span className="h-[1px] w-7 bg-[#FF6B35]" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-[2.15rem] leading-[1.06] font-bold tracking-[-0.025em] text-[#F9FAFB] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]">
            <span className="block">
              {copy.isEn ? <span>{copy.headA}</span> : <span>{bind(block, "title")}</span>}
            </span>
            <span className="block">
              {cfg.isEn ? (
                <span>{cfg.lineTwo}</span>
              ) : (
                <span>{bind(block, "extra.title_line2")}</span>
              )}
            </span>
          </h2>
        </div>
      </div>

      <div {...revealUp(0.08)} className="relative mx-auto mt-10 max-w-[1600px] pb-14 sm:mt-12 sm:pb-24 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#090A0D] to-transparent sm:w-28 lg:w-44"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#090A0D] to-transparent sm:w-28 lg:w-44"
        />

        <div className="space-y-4 sm:space-y-5">
          <MarqueeRow
            items={topRow}
            reverse={false}
            locale={locale}
            ariaLabel={cfg.topAria}
          />

          <MarqueeRow
            items={bottomRow}
            reverse={true}
            locale={locale}
            ariaLabel={cfg.bottomAria}
          />
        </div>
      </div>
    </section>
  );
}
