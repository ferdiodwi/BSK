"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { bind } from "../lib/bind";
import { useLocale } from "../lib/i18n";
import {
  ariaLabelAttr,
  buildDirectWhatsAppUrl,
  childBlocks,
  cmsIgnoreAttrs,
  heroBgImgProps,
  heroBgWrapperAttrs,
  heroBikeImgProps,
  heroBikeParallaxAttr,
  heroBikeStageClass,
  heroEdgeImgProps,
  heroEnterAttr,
  heroMobileMediaQuery,
  heroShadowPosStyle,
  heroSlideCategoryClass,
  heroStageAttr,
  heroStepAria,
  heroTitleParallaxAttr,
  isMainBlock,
  readHeroBike,
  readHeroConfig,
  slideVisibilityClass,
  type SectionComponentProps,
} from "../lib/helpers";

export function Hero({ section, block }: SectionComponentProps) {
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  if (!isMainBlock(block)) return null;

  const cfg = readHeroConfig(block, locale);
  const bikes = childBlocks(section);
  const safeBikes = bikes.length > 0 ? bikes : [block];
  const currentIdx = activeIndex % safeBikes.length;
  const activeBikeBlock = safeBikes[currentIdx] ?? block;
  const prevIdx = currentIdx === 0 ? safeBikes.length - 1 : currentIdx - 1;
  const nextIdx = (currentIdx + 1) % safeBikes.length;
  const prevBikeBlock = safeBikes[prevIdx] ?? activeBikeBlock;
  const nextBikeBlock = safeBikes[nextIdx] ?? activeBikeBlock;

  const activeInfo = readHeroBike(activeBikeBlock, locale);
  const prevInfo = readHeroBike(prevBikeBlock, locale);
  const nextInfo = readHeroBike(nextBikeBlock, locale);

  const handlePrev = () => setActiveIndex(prevIdx);
  const handleNext = () => setActiveIndex(nextIdx);

  const onStageTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const onStageTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? startX) - startX;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) handleNext();
    else handlePrev();
  };

  return (
    <section
      id={cfg.sectionId}
      {...heroStageAttr()}
      className="bsk-dark-section relative flex min-h-[100dvh] flex-col justify-center overflow-x-clip bg-[#07080A] pt-14 pb-12 text-white sm:pt-24 sm:pb-10 md:justify-end md:pt-28 md:pb-12"
    >
      <picture {...heroBgWrapperAttrs()}>
        <source media={heroMobileMediaQuery()} srcSet={cfg.mobileBgSrc} />
        <img
          src={bind(block, "image_url")}
          alt=""
          {...heroBgImgProps()}
          className="pointer-events-auto h-full w-full object-cover object-bottom"
        />
      </picture>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.16)_42%,rgba(0,0,0,0.48)_78%,rgba(7,8,10,0.9)_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-28 bg-gradient-to-b from-transparent via-[#07080A]/75 to-[#07080A]"
      />

      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div {...heroEnterAttr(0)} className="relative z-10 mx-auto max-w-[940px]">
          <div className="flex items-baseline justify-between gap-3 px-1">
            <span className="pointer-events-auto shrink-0 font-condensed text-[11px] tracking-[0.06em] text-white uppercase whitespace-nowrap sm:text-xl lg:text-2xl">
              {cfg.isEn ? <span>{cfg.subtitleLabel}</span> : <span>{bind(block, "subtitle")}</span>}
            </span>
            <div className="pointer-events-auto min-w-0 truncate text-right font-condensed text-[11px] tracking-[0.06em] text-[#FF6B35] uppercase sm:text-xl lg:text-2xl">
              {safeBikes.map((bikeBlock, idx) => {
                const info = readHeroBike(bikeBlock, locale);
                const isActive = idx === currentIdx;
                return (
                  <span
                    key={info.key}
                    aria-hidden={!isActive}
                    className={heroSlideCategoryClass(isActive)}
                  >
                    {info.isEn ? <span>{info.categoryLabel}</span> : <span>{bind(bikeBlock, "subtitle")}</span>}
                  </span>
                );
              })}
            </div>
          </div>

          <h1
            {...heroTitleParallaxAttr()}
            className="pointer-events-auto mt-1 text-center font-condensed text-[clamp(2.9rem,14.8vw,10rem)] leading-[0.83] tracking-[-0.01em] text-white uppercase whitespace-nowrap drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
          >
            {safeBikes.map((bikeBlock, idx) => {
              const info = readHeroBike(bikeBlock, locale);
              const isActive = idx === currentIdx;
              return (
                <span
                  key={info.key}
                  aria-hidden={!isActive}
                  className={slideVisibilityClass(isActive)}
                >
                  {bind(bikeBlock, "title")}
                </span>
              );
            })}
          </h1>
        </div>

        <div className="pointer-events-none relative z-20 mx-auto -mt-9 flex w-full max-w-[1060px] flex-col items-center sm:-mt-14 lg:-mt-22">
          <div
            onTouchStart={onStageTouchStart}
            onTouchEnd={onStageTouchEnd}
            className="relative flex h-[195px] w-full items-end justify-center px-8 touch-pan-y sm:h-[360px] sm:px-14 lg:h-[460px] lg:px-16 xl:h-[500px]"
          >
            <button
              type="button"
              onClick={handlePrev}
              {...ariaLabelAttr(cfg.prevAria)}
              {...cmsIgnoreAttrs()}
              className="pointer-events-auto absolute top-1/2 left-0 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-[#D1D5DB] transition-colors hover:text-white sm:left-1"
            >
              <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
            </button>

            <div {...heroBikeParallaxAttr()} className="flex h-full w-full items-end justify-center">
              {safeBikes.map((bikeBlock, idx) => {
                const info = readHeroBike(bikeBlock, locale);
                const isActive = idx === currentIdx;
                return (
                  <div
                    key={info.key}
                    aria-hidden={!isActive}
                    className={heroBikeStageClass(isActive)}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-[8%] -bottom-2 left-[8%] z-10 h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.52)_48%,transparent_78%)] blur-[4px] sm:h-12"
                    />

                    <div
                      aria-hidden="true"
                      style={heroShadowPosStyle(info.rearX)}
                      className="pointer-events-none absolute bottom-[2%] z-10 h-6 w-[22%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.45)_55%,transparent_80%)] blur-[3px]"
                    />
                    <div
                      aria-hidden="true"
                      style={heroShadowPosStyle(info.frontX)}
                      className="pointer-events-none absolute bottom-[2%] z-10 h-6 w-[22%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.4)_55%,transparent_80%)] blur-[3px]"
                    />

                    <div
                      aria-hidden="true"
                      style={heroShadowPosStyle(info.standX)}
                      className="pointer-events-none absolute -bottom-1 z-10 h-4 w-[16%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.8)_45%,transparent_78%)] blur-[1.5px]"
                    />

                    <img
                      src={bind(bikeBlock, "image_url")}
                      alt={info.imageAlt}
                      width={info.width}
                      height={info.height}
                      {...heroBikeImgProps()}
                      className="pointer-events-auto relative z-20 block h-auto max-h-[195px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_18px_rgba(0,0,0,0.75)] sm:max-h-[360px] lg:max-h-[460px] xl:max-h-[500px]"
                    />
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              {...ariaLabelAttr(cfg.nextAria)}
              {...cmsIgnoreAttrs()}
              className="pointer-events-auto absolute top-1/2 right-0 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-[#D1D5DB] transition-colors hover:text-white sm:right-1"
            >
              <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
            </button>
          </div>

          <div {...heroEnterAttr(0.18)} className="pointer-events-auto relative z-30 mt-4 flex flex-col items-center">
            <a
              href={buildDirectWhatsAppUrl(cfg.whatsappNumber, activeInfo.displayName, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center border-b-2 border-[#FF5722] px-2 pb-1 font-condensed text-base tracking-[0.12em] text-[#FF6B35] uppercase transition-colors hover:border-white hover:text-white sm:text-lg"
            >
              {cfg.isEn ? (
                <span>{cfg.ctaLabel}</span>
              ) : (
                <span>{bind(block, "extra.primary_cta_label")}</span>
              )}
            </a>
          </div>
        </div>
      </div>

      <div {...cmsIgnoreAttrs()} className="pointer-events-none absolute bottom-16 left-0 z-20 hidden md:block lg:bottom-24">
        <button
          type="button"
          onClick={handlePrev}
          {...ariaLabelAttr(heroStepAria(cfg.prevAria, prevInfo.displayName))}
          className="pointer-events-auto relative flex h-[240px] items-end -translate-x-[74%] opacity-75 transition-all duration-300 hover:-translate-x-[68%] hover:opacity-100 lg:h-[310px] lg:-translate-x-[76%] lg:hover:-translate-x-[70%]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[6%] -bottom-1 left-[55%] z-10 block h-5 rounded-full bg-black/85 blur-sm"
          />
          <img
            src={prevInfo.imageSrc}
            alt=""
            width={prevInfo.width}
            height={prevInfo.height}
            {...heroEdgeImgProps()}
            className="relative z-20 h-full w-auto object-contain object-bottom brightness-75 drop-shadow-[0_14px_18px_rgba(0,0,0,0.9)]"
          />
        </button>
      </div>

      <div {...cmsIgnoreAttrs()} className="pointer-events-none absolute right-0 bottom-16 z-20 hidden md:block lg:bottom-24">
        <button
          type="button"
          onClick={handleNext}
          {...ariaLabelAttr(heroStepAria(cfg.nextAria, nextInfo.displayName))}
          className="pointer-events-auto relative flex h-[240px] items-end translate-x-[74%] opacity-75 transition-all duration-300 hover:translate-x-[68%] hover:opacity-100 lg:h-[310px] lg:translate-x-[76%] lg:hover:translate-x-[70%]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[55%] -bottom-1 left-[6%] z-10 block h-5 rounded-full bg-black/85 blur-sm"
          />
          <img
            src={nextInfo.imageSrc}
            alt=""
            width={nextInfo.width}
            height={nextInfo.height}
            {...heroEdgeImgProps()}
            className="relative z-20 h-full w-auto object-contain object-bottom brightness-75 drop-shadow-[0_14px_18px_rgba(0,0,0,0.9)]"
          />
        </button>
      </div>
    </section>
  );
}
